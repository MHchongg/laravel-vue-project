<template>
    <div>
        <el-card>
            <el-form inline class="role-form">
                <el-form-item label="Search Role:">
                    <el-input placeholder="Please input role" v-model="searchNameQuery"></el-input>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" size="default" :disabled="!searchNameQuery.trim()" @click="getAllRoles">Search</el-button>
                    <el-button type="default" size="default" @click="resetSearch">Reset</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 10px 0;">
            <el-button type="primary" size="default" :icon="Plus" @click="openRoleDialog(0)">Add role</el-button>

            <el-table style="margin: 10px 0;" border :data="allRoles">
                <el-table-column type="index" align="center" label="#"></el-table-column>
                <el-table-column align="center" label="ID" prop="id" width="50px"></el-table-column>
                <el-table-column align="center" label="Name" prop="name" show-overflow-tooltip></el-table-column>
                <el-table-column align="center" label="Created At" prop="created_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column align="center" label="Updated At" prop="updated_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column align="center" label="Operation" width="350px">
                    <template #="{row}">
                        <el-button type="primary" size="small" :icon="User" @click="openRoleDrawer(row)">
                            Assign Permission
                        </el-button>
                        <el-button type="primary" size="small" :icon="EditPen" @click="openRoleDialog(1, row)">Edit</el-button>
                        <el-popconfirm :title="`Are you sure to delete ${row.name}`" width="260px" @confirm="confirmDeleteRole(row.id)">
                            <template #reference>
                                <el-button type="danger" size="small" :icon="Delete">Delete</el-button>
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
                :page-sizes="[10, 20, 30]"
                @current-change="getAllRoles"
                @size-change="getAllRoles"
            />
        </el-card>

        <el-dialog v-model="roleDialogVisible" :title="roleDialogTitle" @close="closeRoleDialog">
            <el-form ref="roleDialogFormRef" :rules="rules" :model="roleDialogForm">
                <el-form-item label="Role's Name:" prop="name">
                    <el-input placeholder="Please input role's name" v-model="roleDialogForm.name"></el-input>
                </el-form-item>
            </el-form>

            <template #footer>
                <el-button type="default" size="default" @click="closeRoleDialog">Cancel</el-button>
                <el-button type="primary" size="default" @click="confirmSubmitRoleDialogForm">Confirm</el-button>
            </template>
        </el-dialog>

        <el-drawer v-model="roleDrawerVisible">
            <template #header>
                <h4>Assign Permission</h4>
            </template>

            <template #default>
                <el-tree 
                    :data="allPermissions"
                    show-checkbox
                    node-key="id"
                    :default-checked-keys="allPermissions.filter(p => p.checked).map(p => p.id!)"
                    :props="treeProps"
                    ref="treeRef"
                />
            </template>

            <template #footer>
                <div style="flex: auto;">
                    <el-button type="default" size="default" @click="roleDrawerVisible = false">Cancel</el-button>
                    <el-button type="primary" size="default" @click="confirmUpdateRolePermissions">Confirm</el-button>
                </div>
            </template>
        </el-drawer>
    </div>
</template>

<script lang="ts" setup>

import { Delete, EditPen, Plus, User } from '@element-plus/icons-vue';
import { onMounted, reactive, ref, nextTick } from 'vue';
import aclRoleAPI from '@/api/acl/role';
import notification from '@/utils/notification';
import { Permission, RoleDetail } from '@/types/acl/role';
import dayjs from 'dayjs';
import { ElMessage, FormInstance, FormRules, TableColumnCtx, TreeInstance, TreeOptionProps } from 'element-plus';

const pageNo = ref<number>(1);
const pageSizes = ref<number>(10);
const total = ref<number>(0);
const searchNameQuery = ref<string>("");
const roleDialogVisible = ref<boolean>(false);
const roleDialogTitle = ref<string>("Add Role");
const roleDialogForm = reactive<RoleDetail>({ name: "" });
const roleDialogFormRef = ref<FormInstance>();
const rules: FormRules = {
    'name': [
        { required: true, trigger: 'change' },
        { min: 4, trigger: 'change' },
    ]
};
const roleDrawerVisible = ref<boolean>(false);
const roleDrawerRoleID = ref<number>(0);
const treeProps = ref<TreeOptionProps>({
    label: 'name',
});
const treeRef = ref<TreeInstance>();
const isCreate = ref<boolean>(true);

const allRoles = ref<RoleDetail[]>([]);
const allPermissions = ref<Permission[]>([]);

const getAllRoles = async () => {
    try {
        const response = await aclRoleAPI.getAllRoles(pageNo.value, pageSizes.value, searchNameQuery.value);
        allRoles.value = response.data.records;
        total.value = response.data.total;
    }
    catch (error) {
        notification.error(error);
    }
}

const getAllPermissions = async () => {
    try {
        const response = await aclRoleAPI.getAllPermissions(undefined, undefined, undefined, roleDrawerRoleID.value);
        allPermissions.value = response.data.records;
    }
    catch (error) {
        notification.error(error);
    }
}

const dateColFormatter = (row: RoleDetail, column: TableColumnCtx<RoleDetail>, cellValue: string, index: number) => {
    return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss');
}

const resetSearch = () => {
    searchNameQuery.value = '';
    getAllRoles();
}

const openRoleDialog = async (option: number, data?: RoleDetail) => {

    roleDialogVisible.value = true;
    await nextTick();
    roleDialogFormRef.value?.clearValidate();

    if (option === 0) {
        roleDialogTitle.value = "Add Role";
        isCreate.value = true;
    }
    else {
        roleDialogTitle.value = "Update Role";
        isCreate.value = false;
        Object.assign(roleDialogForm, { id: data?.id, name: data?.name });
    }
}

const closeRoleDialog = () => {
    roleDialogVisible.value = false;
    Object.assign(roleDialogForm, { name: "" });
}

const confirmSubmitRoleDialogForm = async () => {
    await roleDialogFormRef.value?.validate(async (valid) => {
        if (valid) {
            try {
                let response;
                if (isCreate.value) {
                    response = await aclRoleAPI.addRole(roleDialogForm);
                }
                else {
                    response = await aclRoleAPI.updateRole(roleDialogForm);
                }

                roleDialogVisible.value = false;

                getAllRoles();

                ElMessage({
                    type: 'success',
                    message: response.message
                });
            }
            catch (error) {
                notification.error(error);
            }
        }
    });
}

const confirmUpdateRolePermissions = async () => {
    try {
        const permission_ids = treeRef.value?.getCheckedKeys();
        const response = await aclRoleAPI.updateRolePermissions({ 
            role_id: roleDrawerRoleID.value, permission_ids: permission_ids as number[]
        });

        roleDrawerVisible.value = false;

        ElMessage({
            type: 'success',
            message: response.message
        });
    }
    catch (error) {
        notification.error(error);
    }
}

const confirmDeleteRole = async (id: number) => {
    try {
        const response = await aclRoleAPI.deleteRole(id);

        getAllRoles();

        ElMessage({
            type: 'success',
            message: response.message,
        });
    }
    catch (error) {
        notification.error(error);
    }
}

const openRoleDrawer = (data: RoleDetail) => {
    roleDrawerVisible.value = true;
    roleDrawerRoleID.value = data.id!;

    getAllPermissions();

}

onMounted(() => {
    getAllRoles();
});

</script>

<style lang="scss" scoped>

.role-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
}

</style>