<template>
    <div>
        <el-card class="box-card">
            <el-button type="primary" size="default" :icon="Plus" @click="addTrademark">Add trademark</el-button >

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
                        <el-button type="warning" size="small" :icon="EditPen" @click="editTrademark(row)" />

                        <el-popconfirm :title="`Are you sure you want to delete ${row.name}`" width="250px" :icon="Delete" @confirm="deleteTrademark(row.id)">
                            <template #reference>
                                <el-button type="danger" size="small" :icon="Delete" />
                            </template>
                        </el-popconfirm>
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
                @current-change="getTrademark"
                @size-change="changePageSize"
            />
        </el-card>

        <el-dialog v-model="dialogFormVisible" :title="dialogTitle" @closed="trademarkDialogFormRef?.resetFields()">
            <el-form style="width: 80%;" :model="trademarkDialogForm" :rules="rules" ref="trademarkDialogFormRef">
                <el-form-item label="Trademark Name" label-width="150px" prop="name">
                    <el-input placeholder="Please input trademark name" v-model="trademarkDialogForm.name"></el-input>
                </el-form-item>

                <el-form-item label="Trademark Logo" label-width="150px" prop="logo" ref="logoFieldRef">
                    <el-input placeholder="Plese input logo image url" :prefix-icon="UploadFilled" v-model="trademarkDialogForm.logo"></el-input>
                    <img v-if="trademarkDialogForm.logo && logoFieldRef?.validateState === 'success'" :src="trademarkDialogForm.logo" alt="upload-logo" style="width: 250px; height: 200px;">
                </el-form-item>
            </el-form>

            <template #footer>
                <el-button type="default" size="default" @click="dialogFormVisible = false">Cancel</el-button>
                <el-button type="primary" size="default" @click="submitTrademarkForm">Confirm</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>

import { Plus, EditPen, Delete, UploadFilled } from "@element-plus/icons-vue";
import { ref, onMounted, reactive, nextTick } from "vue";
import tradeMarkAPI from "@/api/product/trademark";
import axios from "axios";
import { ElNotification, FormRules, FormInstance, FormItemInstance, ElMessage } from "element-plus";
import { Trademark } from "@/types/product/trademark";

const pageNo = ref<number>(1);
const pageLimit = ref<number>(3);
const total = ref<number>(0);
const trademarkArr = ref<Trademark[]>([]);
const dialogFormVisible = ref<boolean>(false);
const dialogTitle = ref<string>("Add Trademark");
const isCreate = ref<boolean>(false);
const trademarkDialogForm = reactive<Trademark>({
    name: "",
    logo: ""
});
const trademarkDialogFormRef = ref<FormInstance>();
const logoFieldRef = ref<FormItemInstance>();
const rules: FormRules = {
  name: [
    { required: true, message: 'Please input the name', trigger: 'change' },
  ],
  logo: [
    { required: true, message: 'Please input the logo url', trigger: 'change' },
    { type: 'url', trigger: 'change' }
  ]
};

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
                message: 'Unexpected Error. - get trademark'
            });
        }
    }
}

onMounted(() => {
    getTrademark();
});

const changePageSize = () => {
    pageNo.value = 1;
    getTrademark();
}

const addTrademark = () => {
    isCreate.value = true;
    dialogTitle.value = "Add Trademark";
    dialogFormVisible.value = true;
}

const editTrademark = async (trademark: Trademark) => {
    isCreate.value = false;
    Object.assign(trademarkDialogForm, { name: "", logo: "" });
    dialogTitle.value = "Edit Trademark";
    dialogFormVisible.value = true;
    await nextTick();
    Object.assign(trademarkDialogForm, trademark);
}

const deleteTrademark = async (id: number) => {
    try {
        const response = await tradeMarkAPI.deleteTradeMark(id);

        ElMessage({
            type: 'success',
            message: response.message
        });

        getTrademark();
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
                message: 'Unexpected Error. - Delete Trademark'
            });
        }
    }
}

const submitTrademarkForm = async () => {
    if (!trademarkDialogFormRef.value) return;

    await trademarkDialogFormRef.value.validate(async (valid) => {
        if (valid) {
            try {
                let response;
                if (isCreate.value) {
                    response = await tradeMarkAPI.addTradeMark(trademarkDialogForm);
                }
                else {
                    response = await tradeMarkAPI.updateTradeMark(trademarkDialogForm);
                }

                dialogFormVisible.value = false;
                ElMessage({
                    type: 'success',
                    message: response.message
                });

                getTrademark();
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
    });
}

</script>
