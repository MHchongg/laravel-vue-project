<template>
    <div>
        <el-card style="height: 80px;">
            <el-form inline class="user-form">
                <el-form-item label="Username:">
                    <el-input placeholder="Please input username"></el-input>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" size="default">Search</el-button>
                    <el-button type="default" size="default">Reset</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 10px 0;">
            <el-button type="primary" size="default">Add</el-button>
            <el-button type="danger" size="default">Delete rows</el-button>

            <el-table style="margin: 10px 0;" border :data="users">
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
                        <el-button type="primary" size="small" :icon="Avatar">Assign Roles</el-button>
                        <el-button type="primary" size="small" :icon="EditPen">Edit</el-button>
                        <el-button type="primary" size="small" :icon="DeleteFilled">Delete</el-button>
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
    </div>
</template>

<script lang="ts" setup>

import aclUserAPI from '@/api/acl/user';
import { User, Role } from '@/types/user';
import notification from '@/utils/notification';
import { Avatar, DeleteFilled, EditPen } from '@element-plus/icons-vue';
import { TableColumnCtx } from 'element-plus';
import { ref, onMounted } from 'vue';
import dayjs from 'dayjs';

const pageNo = ref<number>(1);
const pageSizes = ref<number>(5);
const total = ref<number>(0);
const users = ref<User[]>([]);

const getAllUsers = async () => {
    try {
        const response = await aclUserAPI.getAllUsers(pageNo.value, pageSizes.value);
        total.value = response.data.total;
        users.value = response.data.records;
    }
    catch (error) {
        notification.error(error);
    }
}

const roleColFormatter = (row: User, column: TableColumnCtx<User>, cellValue: Role[], index: number) => {
    return cellValue.map(role => role.name).join(",");
}

const dateColFormatter = (row: User, column: TableColumnCtx<User>, cellValue: string, index: number) => {
    return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss');
}

onMounted(async () => {
    getAllUsers();
});

</script>

<style lang="scss" scoped>

.user-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

</style>