<template>
    <div>
        <el-card>
            <el-form inline class="permission-form">
                <el-form-item label="Search Permission:">
                    <el-input placeholder="Please input permission" v-model="searchNameQuery"></el-input>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" size="default" :disabled="!searchNameQuery.trim()" @click="getAllPermissions">Search</el-button>
                    <el-button type="default" size="default" @click="resetSearch">Reset</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-table style="margin: 10px 0;" border :data="allPermissions">
            <el-table-column type="index" align="center" label="#"></el-table-column>
            <el-table-column align="center" label="ID" prop="id" width="50px"></el-table-column>
            <el-table-column align="center" label="Name" prop="name" show-overflow-tooltip></el-table-column>
            <el-table-column align="center" label="Created At" prop="created_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column align="center" label="Updated At" prop="updated_at" :formatter="dateColFormatter" show-overflow-tooltip></el-table-column>
        </el-table>

        <el-pagination 
            :total="total" 
            :background="true" 
            layout="prev, pager, next, jumper, ->, sizes, total"
            v-model:current-page="pageNo"
            v-model:page-size="pageSizes"
            :page-sizes="[5,10]"
            @current-change="getAllPermissions"
            @size-change="getAllPermissions"
        />
    </div>
</template>

<script lang="ts" setup>

import aclRoleAPI from '@/api/acl/role';
import notification from '@/utils/notification';
import { ref, onMounted } from 'vue';
import dayjs from 'dayjs';
import { Permission } from '@/types/acl/role';
import { TableColumnCtx } from 'element-plus';

const total = ref<number>(0);
const pageNo = ref<number>(1);
const pageSizes = ref<number>(5);
const searchNameQuery = ref<string>("");

const allPermissions = ref<Permission[]>([]);

const getAllPermissions = async () => {
    try {
        const response = await aclRoleAPI.getAllPermissions(pageNo.value, pageSizes.value, searchNameQuery.value);
        allPermissions.value = response.data.records;
        total.value = response.data.total;
    }
    catch (error) {
        notification.error(error);
    }
}

const dateColFormatter = (row: Permission, column: TableColumnCtx<Permission>, cellValue: string, index: number) => {
    return dayjs(cellValue).format('YYYY-MM-DD HH:mm:ss');
}

const resetSearch = () => {
    searchNameQuery.value = '';
    getAllPermissions();
}

onMounted(() => {
    getAllPermissions();
});

</script>

<style lang="scss" scoped>

.permission-form {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
}

</style>