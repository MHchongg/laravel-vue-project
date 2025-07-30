<template>
    <div>
        <el-card style="height: 80px;">
            <el-form inline class="user-form">
                <el-form-item label="Username:">
                    <el-input placeholder="Please input username" v-model="searchNameQuery"></el-input>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" size="default" :disabled="!searchNameQuery.trim()" @click="searchUser">Search</el-button>
                    <el-button type="default" size="default" @click="resetSearch">Reset</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 10px 0;">
            <el-button type="primary" size="default" @click="openDrawer(0)">Add</el-button>
            <el-button type="danger" size="default" :disabled="selectedUserIDs.length <= 0" @click="confirmDeleteUser(selectedUserIDs)">Delete rows</el-button>

            <el-table style="margin: 10px 0;" border :data="users" @selection-change="selectUserChange">
                <el-table-column type="selection" align="center"></el-table-column>
                <el-table-column type="index" label="#" align="center"></el-table-column>
                <el-table-column label="ID" align="center" prop="id" width="50px"></el-table-column>
                <el-table-column label="Email" align="center" prop="email" show-overflow-tooltip></el-table-column>
                <el-table-column label="Name" align="center" prop="name" show-overflow-tooltip></el-table-column>
                <el-table-column label="Roles" align="center" prop="roles" :formatter="roleColFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column label="Created At" align="center" prop="created_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column label="Updated At" align="center" prop="updated_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column label="Operations" width="300px" align="center">
                    <template #="{row, $index}">
                        <el-button type="primary" size="small" :icon="Avatar" @click="openRoleDrawer(row)">Assign Roles</el-button>
                        <el-button type="primary" size="small" :icon="EditPen" @click="openDrawer(1, row)">Edit</el-button>
                        <el-popconfirm :title="`Are you sure to delete ${row.name}?`" width="260px" @confirm="confirmDeleteUser([row.id])">
                            <template #reference>
                                <el-button type="primary" size="small" :icon="DeleteFilled">Delete</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>

            <el-pagination 
                :total="total" 
                :background="true" 
                layout="prev, pager, next, jumper, ->, sizes, total"
                v-model:current-page="pageNo"
                v-model:page-size="pageSizes"
                :page-sizes="[5, 7, 9]"
                @current-change="getAllUsers"
                @size-change="getAllUsers"
            />
        </el-card>

        <el-drawer v-model="userDrawer" @close="closeDrawer">
            <template #header>
                <h4>{{ userFormTitle }}</h4>
            </template>

            <template #default>
                <el-form :model="userForm" :rules="userFormRules" ref="userFormRef">
                    <el-form-item label="User Name" prop="name">
                        <el-input placeholder="Please input user name" v-model="userForm.name"></el-input>
                    </el-form-item>
                    <el-form-item label="Email" prop="email">
                        <el-input placeholder="Please input email" v-model="userForm.email"></el-input>
                    </el-form-item>
                </el-form>
            </template>

            <template #footer>
                <div style="flex: auto;">
                    <el-button @click="closeDrawer">Cancel</el-button>
                    <el-button type="primary" @click="submitUserForm">Confirm</el-button>
                </div>
            </template>
        </el-drawer>

        <el-drawer v-model="roleDrawer">
            <template #header>
                <h4>Assign Role</h4>
            </template>

            <template #default>
                <el-form>
                    <el-form-item label="User Name">
                        <el-input v-model="userForm.name" disabled></el-input>
                    </el-form-item>

                    <el-form-item label="Role List">
                        <el-checkbox 
                            v-model="isCheckAll" 
                            :indeterminate="isIndeterminate" 
                            @change="handleCheckAllChange"
                            style="width: 100%;"
                        >
                            Check All
                        </el-checkbox>

                        <el-checkbox-group v-model="checkedRoles" @change="handleCheckedRolesChange">
                            <el-checkbox v-for="role in allRoles" :key="role.id" :label="role.name" :value="role.id">{{ role.name }}</el-checkbox>
                        </el-checkbox-group>
                    </el-form-item>
                </el-form>
            </template>

            <template #footer>
                <el-button @click="roleDrawer = false">Cancel</el-button>
                <el-button type="primary" @click="confirmUpdateRole">Confirm</el-button>
            </template>
        </el-drawer>
    </div>
</template>

<script lang="ts" setup>

import aclUserAPI from '@/api/acl/user';
import { User, Role } from '@/types/user';
import notification from '@/utils/notification';
import { Avatar, DeleteFilled, EditPen } from '@element-plus/icons-vue';
import { ElMessage, FormInstance, FormRules, TableColumnCtx } from 'element-plus';
import { ref, onMounted, reactive, nextTick, toRaw } from 'vue';
import dayjs from 'dayjs';
import useUserStore from '@/store/modules/user';
import aclRoleAPI from '@/api/acl/role';

const userStore = useUserStore();

const pageNo = ref<number>(1);
const pageSizes = ref<number>(5);
const total = ref<number>(0);
const users = ref<User[]>([]);
const userDrawer = ref<boolean>(false);
const userForm = reactive<User>({
    id: null,
    name: "",
    email: "",
});
const userFormTitle = ref<string>('Add User');
const isCreate = ref<boolean>(true);
const userFormRules: FormRules = {
    "name" : [
        { required: true, trigger: 'change' },
        { min: 5, trigger: 'change' },
    ],
    "email": [
        { required: true, trigger: 'change' },
        { type: 'email', trigger: 'change' },
    ]
};
const userFormRef = ref<FormInstance>();
const selectedUserIDs = ref<number[]>([]);

const roleDrawer = ref<boolean>(false);
const isCheckAll = ref<boolean>(false);
const isIndeterminate = ref<boolean>(false);
const allRoles = ref<Role[]>([]);
const checkedRoles = ref<number[]>([]);

const searchNameQuery = ref<string>("");

const getAllUsers = async () => {
    try {
        const response = await aclUserAPI.getAllUsers(pageNo.value, pageSizes.value, searchNameQuery.value);
        total.value = response.data.total;
        users.value = response.data.records;
    }
    catch (error) {
        notification.error(error);
    }
}

const getAllRoles = async () => {
    try {
        const response = await aclRoleAPI.getAllRoles();
        allRoles.value = response.data.records;
    }
    catch (error) {
        notification.error(error)
    }
}

const roleColFormatter = (row: User, column: TableColumnCtx<User>, cellValue: Role[], index: number) => {
    return cellValue.map(role => role.name).join(",");
}

const dateColFormatter = (row: User, column: TableColumnCtx<User>, cellValue: string, index: number) => {
    return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss');
}

const openDrawer = async (option: number, data?: User) => {
    userDrawer.value = true;
    await nextTick();
    userFormRef.value?.clearValidate();

    if (option === 0) {
        isCreate.value = true;
        userFormTitle.value = 'Add User';
    }
    else {
        isCreate.value = false;
        userFormTitle.value = 'Edit User';

        Object.assign(userForm, data);
    }
}

const closeDrawer = () => {
    userDrawer.value = false;
    Object.assign(userForm, {
        id: null,
        name: "",
        email: "",
    });
}

const submitUserForm = async () => {
    await userFormRef.value?.validate(async (valid) => {
        if (valid) {
            try {
                let response;
                if (isCreate.value) {
                    response = await aclUserAPI.addUser(userForm);
                }
                else {
                    response = await aclUserAPI.updateUser(userForm);

                    if (userStore.user.id === userForm.id) {
                        userStore.$patch({
                            user: structuredClone(toRaw(userForm)),
                        });
                    }
                }

                userDrawer.value = false;
                ElMessage({
                    type: 'success',
                    message: response.message,
                });

                Object.assign(userForm, {
                    id: null,
                    name: "",
                    email: "",
                });

                getAllUsers();
            }
            catch (error) {
                notification.error(error)
            }
        }
    })
}

const openRoleDrawer = (data: User) => {
    roleDrawer.value = true;
    Object.assign(userForm, data);
    checkedRoles.value = data.roles?.map(role => role.id!) ?? [];

    handleCheckedRolesChange();
}

const handleCheckAllChange = (val: boolean) => {
    checkedRoles.value = val ? allRoles.value.map(role => role.id!) : [];
    isIndeterminate.value = false;
}

const handleCheckedRolesChange = () => {
    const checkedCount = checkedRoles.value.length;
    isCheckAll.value = checkedCount === allRoles.value.length;
    isIndeterminate.value = checkedCount > 0 && checkedCount < allRoles.value.length;
}

const confirmUpdateRole = async () => {
    try {
        const response = await aclRoleAPI.updateUserRole({ roles: checkedRoles.value, user_id: userForm.id! });

        ElMessage({
            type: 'success',
            message: response.message
        });

        getAllUsers();

        if (userForm.id === userStore.user.id) {
            userStore.getUser();
        }

        roleDrawer.value = false;
    }
    catch (error) {
        notification.error(error);
    }
}

const confirmDeleteUser = async (ids: number[]) => {
    try {
        const response = await aclUserAPI.deleteUsers(ids);

        ElMessage({
            type: 'success',
            message: response.message
        });

        getAllUsers();
    }
    catch (error) {
        notification.error(error);
    }
}

const selectUserChange = (value: User[]) => {
    selectedUserIDs.value = value.map(user => user.id!);
}

const searchUser = () => {
    getAllUsers();
}

const resetSearch = () => {
    searchNameQuery.value = '';
    getAllUsers();
}

onMounted(async () => {
    getAllUsers();
    getAllRoles();
});

</script>

<style lang="scss" scoped>

.user-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

</style>