<template>
    <template v-for="(route, index) in menuList" :key="route.name">
        <el-menu-item v-if="!route.children" :index="route.name" @click="navigate">
            <template #title>
                <el-icon>
                    <component :is="route.meta?.icon" v-if="route.meta?.icon" />
                </el-icon>
                <span>{{ route.meta?.title ?? route.name }}</span>
            </template>
        </el-menu-item>

        <el-menu-item v-if="route.children && route.children.length === 1" :index="route.children[0].name" @click="navigate">
            <template #title>
                <el-icon>
                    <component :is="route.children[0].meta?.icon" v-if="route.children[0].meta?.icon" />
                </el-icon>
                <span>{{ route.children[0].meta?.title ?? route.children[0].name }}</span>
            </template>
        </el-menu-item>

        <el-sub-menu v-if="route.children && route.children.length > 1" :index="route.name">
            <template #title>
                <el-icon>
                    <component :is="route.meta?.icon" v-if="route.meta?.icon" />
                </el-icon>
                <span>{{ route.meta?.title ?? route.name }}</span>
            </template>
            <Menu :menuList="route.children"></Menu>
        </el-sub-menu>
    </template>
</template>

<script lang="ts" setup>

import { RouteRecordRaw } from 'vue-router';
import { MenuItemRegistered } from 'element-plus';
import router from '@/router';

defineProps<{
    menuList: RouteRecordRaw[]
}>();

const navigate = (inst: MenuItemRegistered) => {
    router.push({ name: inst.index });
}

</script>