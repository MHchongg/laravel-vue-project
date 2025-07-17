<template>
    <div>
        <el-button type="primary" size="small" :icon="Search" round>
            Hello
        </el-button>

        <h2>
            Test
        </h2>
    </div>
</template>

<script lang="ts" setup>
import { Search } from "@element-plus/icons-vue";

console.log(import.meta.env.VITE_APP_NAME);
</script>

<style lang="scss" scoped>
div {
    h2 {
        color: $red-color-text;
    }
}
</style>
