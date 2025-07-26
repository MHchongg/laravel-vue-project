<template>
    <div>
        <el-card>
            <el-form inline>
                <el-form-item label="First level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c1ID" @change="getCategory('c1')" :disabled="scene === 1">
                        <el-option 
                            v-for="(c, index) in category1" 
                            :key="c.id" 
                            :label="c.name"
                            :value="c.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="Second level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c2ID" @change="getCategory('c2')" :disabled="scene === 1">
                        <el-option 
                            v-for="(c, index) in category2" 
                            :key="c.id" 
                            :label="c.name"
                            :value="c.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="Third level category">
                    <el-select placeholder="Select" style="width: 200px" v-model="c3ID" @change="getAttribute" :disabled="scene === 1">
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
            <div v-show="scene === 0">
                <el-button type="primary" size="default" :icon="Plus" :disabled="!c3ID" @click="changeScene(1)">Add attribute</el-button>

                <el-table style="margin: 10px 0;" border :data="attributes">
                    <el-table-column label="No" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column label="Name" width="120px" prop="name"></el-table-column>
                    <el-table-column label="Attributes">
                        <template #="{row}">
                            <el-tag style="margin: 5px" v-for="(item, index) in row.value" :key="item">
                                {{ item }}
                            </el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="Operation" width="120px">
                        <template #="{row}">
                            <el-button type="primary" size="small" :icon="Edit" @click="changeScene(1, row)"></el-button>
                            <el-popconfirm :title="`Are you sure to delete ${row.name}?`" width="200px" @confirm="deleteAttribute(row.id)">
                                <template #reference>
                                    <el-button type="danger" size="small" :icon="Delete"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <div v-show="scene === 1">
                <el-form inline>
                    <el-form-item label="Attribute Name">
                        <el-input placeholder="Please input attribute name" v-model="attributeFormData.name"></el-input>
                    </el-form-item>
                </el-form>

                <el-button type="primary" size="default" :icon="Plus" :disabled="!canAddNewAttributeValue" @click="attributeFormData.value.push('')">Add</el-button>
                <el-button type="default" size="default" @click="changeScene(0)">Cancel</el-button>

                <el-table border style="margin: 10px 0;" :data="attributeFormData.value">
                    <el-table-column width="80px" type="index" align="center" label="No"></el-table-column>
                    <el-table-column label="Attribute Name">
                        <template #="{row, $index}">
                            <el-form-item :error="duplicatedValues.includes(row) ? 'Duplicated value' : ''">
                                <el-input 
                                    placeholder="Please input new attribute value" 
                                    v-model="attributeFormData.value[$index]" 
                                    size="small"
                                >
                                </el-input>
                            </el-form-item>
                        </template>
                    </el-table-column>
                    <el-table-column label="Operation">
                        <template #="{row}">
                            <el-button type="danger" size="small" :icon="Delete" @click="removeAttributeValue(row)"></el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <el-button type="primary" size="default" @click="saveAttribute" :disabled="!canSubmitAttributeForm">Save</el-button>
                <el-button type="default" size="default" @click="changeScene(0)">Cancel</el-button>
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup>

import { Delete, Edit, Plus } from '@element-plus/icons-vue';
import attributeAPI from '@/api/product/attribute';
import { Attribute, Category } from '@/types/product/attribute';
import { onMounted, reactive, ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import notification from '@/utils/notification';

const category1 = ref<Category[]>([]);
const category2 = ref<Category[]>([]);
const category3 = ref<Category[]>([]);
const c1ID = ref<number | null>(null);
const c2ID = ref<number | null>(null);
const c3ID = ref<number | null>(null);

const attributes = ref<Attribute[]>([]);
const attributeFormData = reactive<Attribute>({
    name: "",
    value: [],
    parent_id: null,
});
const duplicatedValues = ref<string[]>([]);
const canAddNewAttributeValue = ref<boolean>(false);
const canSubmitAttributeForm = ref<boolean>(false);
const isAddNewAttribute = ref<boolean>(true);

const scene = ref<number>(0);

const getCategory = async (c: string) => {

    switch (c) {
        case 'c1' :
            c2ID.value = null;
            category2.value = [];
            c3ID.value = null;
            category3.value = [];
            attributes.value = [];
            break;
        case 'c2':
            c3ID.value = null;
            category3.value = [];
            attributes.value = [];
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
        notification.error(error);
    }
}

const getAttribute = async () => {
    if (c3ID.value) {
        try {
            const response = await attributeAPI.getAttribute(c3ID.value);
            attributes.value = response.data.attribute;
        }
        catch (error) {
            notification.error(error);
        }
    }
}

const removeAttributeValue = (value: string) => {
    attributeFormData.value.splice(attributeFormData.value.indexOf(value), 1);
}

const deleteAttribute = async (id: number) => {
    try {
        const response = await attributeAPI.deleteAttribute(id);

        ElMessage({
            type: 'success',
            message: response.message,
        });

        getAttribute();
    }
    catch (error) {
        notification.error(error);
    }
}

const saveAttribute = async () => {
    try {
        let response;
        if (isAddNewAttribute.value) {
            response = await attributeAPI.addAttribute(attributeFormData);
        }
        else {
            response = await attributeAPI.updateAttribute(attributeFormData);
        }

        ElMessage({
            type: 'success',
            message: response.message,
        });

        changeScene(0);
        getAttribute();
    }
    catch (error) {
        notification.error(error);
    }
}

watch(() => [attributeFormData.value, attributeFormData.name], () => {
    duplicatedValues.value = attributeFormData.value.filter((val, index, arr) => arr.indexOf(val) !== index);
    const hasDuplicatedValues = duplicatedValues.value.length >= 1;
    const isValidValue = attributeFormData.value.every(val => typeof val === 'string' && val.trim() !== '');
    const hasAttributeName = attributeFormData.name.trim() !== "";
    const hasAttributeValues = attributeFormData.value.length > 0;

    canAddNewAttributeValue.value = !hasDuplicatedValues && isValidValue && hasAttributeName;
    canSubmitAttributeForm.value = !hasDuplicatedValues && isValidValue && hasAttributeName && hasAttributeValues;

    if (hasDuplicatedValues) {
        ElMessage({
            type: 'error',
            message: 'Duplicated value',
        });
    }
    else {
        duplicatedValues.value = [];
    }

}, { deep: true });

const changeScene = (sceneNum: number, data?: Attribute) => {
    scene.value = sceneNum;

    if (scene.value === 1) {
        if (data) {
            isAddNewAttribute.value = false;
            Object.assign(attributeFormData, JSON.parse(JSON.stringify({
                id: data.id,
                name: data.name,
                value: data.value,
            })));
        }
        else {
            isAddNewAttribute.value = true;
            Object.assign(attributeFormData, {
                name: "",
                value: [],
                parent_id: null,
            });
        }
        attributeFormData.parent_id = c3ID.value;
    }
}

onMounted(() => {
    getCategory('c1');
});

</script>
