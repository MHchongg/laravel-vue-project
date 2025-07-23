<template>
    <el-card class="box-card">
        <el-button type="primary" size="default" :icon="Plus" >Add trademark</el-button >

        <el-table style="margin: 10px 0" :data="trademarkArr" border>
            <el-table-column label="No" width="80px" align="center" type="index"></el-table-column>
            <el-table-column label="Name" prop="name"></el-table-column>
            <el-table-column label="Logo">
                <template #="{row}">
                    <img :src="row.logo" alt="logo" style="width: 100px; height: 100px;">
                </template>
            </el-table-column>
            <el-table-column label="Operation">
                <template #="{row}">
                    <el-button type="warning" size="small" :icon="EditPen" />
                    <el-button type="danger" size="small" :icon="Delete" />
                </template>
            </el-table-column>
        </el-table>

        <el-pagination
            v-model:current-page="pageNo"
            v-model:page-size="pageLimit"
            :page-sizes="[1, 3, 5, 7, 9]"
            :background="true"
            layout="prev, pager, next, jumper, ->, sizes, total"
            :total="total"
        />
    </el-card>
</template>

<script lang="ts" setup>

import { Plus, EditPen, Delete } from "@element-plus/icons-vue";
import { ref, onMounted } from "vue";
import tradeMarkAPI from "@/api/product/trademark";
import axios from "axios";
import { ElNotification } from "element-plus";
import { Trademark } from "@/types/product/trademark";

const pageNo = ref<number>(1);
const pageLimit = ref<number>(3);
const total = ref<number>(0);
const trademarkArr = ref<Trademark[]>([]);

const getTrademark = async () => {
    try {
        const response = await tradeMarkAPI.getTradeMark(pageNo.value, pageLimit.value);
        total.value = response.data.total;
        trademarkArr.value = response.data.records;
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            ElNotification({
                type: 'error',
                message: error.response?.data?.message
            });
        }
        else {
            ElNotification({
                type: 'error',
                message: 'Unexpected Error.'
            });
        }
    }
}

onMounted(() => {
    getTrademark();
});

</script>
