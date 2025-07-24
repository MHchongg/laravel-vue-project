<template>
    <div>
        <el-card>
            <el-form :inline="true">
                <el-form-item label="First level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c1ID" @change="getCategory('c1')">
                        <el-option 
                            v-for="(c, index) in category1" 
                            :key="c.id" 
                            :label="c.name"
                            :value="c.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="Second level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c2ID" @change="getCategory('c2')">
                        <el-option 
                            v-for="(c, index) in category2" 
                            :key="c.id" 
                            :label="c.name"
                            :value="c.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="Third level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c3ID">
                        <el-option 
                            v-for="(c, index) in category3" 
                            :key="c.id" 
                            :label="c.name"
                            :value="c.id">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 10px 0"> 
            <el-button type="primary" size="default" :icon="Plus" :disabled="!c3ID">Add attribute</el-button>

            <el-table style="margin: 10px 0;" border>
                <el-table-column label="No" type="index" align="center" width="80px"></el-table-column>
                <el-table-column label="Name" width="120px"></el-table-column>
                <el-table-column label="Attributes"></el-table-column>
                <el-table-column label="Operation" width="120px"></el-table-column>
            </el-table>
        </el-card>
    </div>
</template>

<script lang="ts" setup>

import { Plus } from '@element-plus/icons-vue';

import attributeAPI from '@/api/product/attribute';
import { Category } from '@/types/product/attribute';
import { onMounted, ref } from 'vue';
import axios from 'axios';
import { ElNotification } from 'element-plus';

const category1 = ref<Category[]>([]);
const category2 = ref<Category[]>([]);
const category3 = ref<Category[]>([]);
const c1ID = ref<number | null>(null);
const c2ID = ref<number | null>(null);
const c3ID = ref<number | null>(null);

const getCategory = async (c: string) => {

    switch (c) {
        case 'c1' :
            c2ID.value = null;
            category2.value = [];
            c3ID.value = null;
            category3.value = [];
            break;
        case 'c2':
            c3ID.value = null;
            category3.value = [];
            break;
        default:
            break;
    }

    try {
        const response = await attributeAPI.getCategory(c1ID.value, c2ID.value, c3ID.value);
        
        switch (response.data.level) {
            case 2:
                category2.value = response.data.category;
                break;
            case 3:
                category3.value = response.data.category;
                break;
            default:
                category1.value = response.data.category;
                break;
        }
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            ElNotification({
                type: 'error',
                message: error.response?.data.message,
            });
        }
        else {
            ElNotification({
                type: 'error',
                message: 'Unexpected error - getCategory',
            });
        }
    }
}

onMounted(() => {
    getCategory('c1');
});

</script>
