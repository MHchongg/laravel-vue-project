<template>
    <div>
        <el-button type="primary" size="small" :icon="Search" round @click="test">
            Hello
        </el-button>

        <h2>
            Test
        </h2>
    </div>
</template>

<script lang="ts" setup>
import { Search } from "@element-plus/icons-vue";
import request from "./utils/request";
import { ElMessage } from "element-plus";

interface TestResponse {
    message: string,
}

const test = async () => {
    try {
        const data = await request.get<any, TestResponse>('/test');
        ElMessage({
            type: 'success',
            message: data.message
        });
    }
    catch (error: any) {
        ElMessage({
            type: 'error',
            message: error.message
        });
    }
}
</script>

<style lang="scss" scoped>
div {
    h2 {
        color: $red-color-text;
    }
}
</style>
