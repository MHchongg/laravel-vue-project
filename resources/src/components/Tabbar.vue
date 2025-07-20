<template>
    <div class="tabbar">
        <div class="tabbar-left">
            <el-icon style="margin-right: 10px; cursor: pointer;" @click="toggleTabbar">
                <component :is="settingStore.isCollapse ? Fold : Expand"></component>
            </el-icon>

            <el-breadcrumb :separator-icon="ArrowRight">
                <el-breadcrumb-item>test</el-breadcrumb-item>
                <el-breadcrumb-item>test2</el-breadcrumb-item>
            </el-breadcrumb>
        </div>

        <div class="tabbar-right">
            <el-button size="small" :icon="Refresh" circle></el-button>
            <el-button size="small" :icon="FullScreen" circle></el-button>
            <el-button size="small" :icon="Setting" circle></el-button>

            <img src="@/assets/images/logo.jpg" alt="avatar" style="width: 24px; height: 24px; margin: 0 10px;">

            <el-dropdown>
                <span class="el-dropdown-link">
                    Admin
                    <el-icon class="el-icon--right">
                        <ArrowDown/>
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>
                            Logout
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>

<script lang="ts" setup>

import { Expand, Fold, ArrowRight, Refresh, FullScreen, Setting, ArrowDown } from '@element-plus/icons-vue';
import useSettingStore from '@/store/modules/setting';

const settingStore = useSettingStore();

const toggleTabbar = () => {
    settingStore.isCollapse = !settingStore.isCollapse;
}

</script>

<style lang="scss" scoped>

.tabbar {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    background-image: linear-gradient(to right, white, whitesmoke, white);

    .tabbar-left {
        display: flex;
        align-items: center;
        margin-left: 20px;
    }

    .tabbar-right {
        display: flex;
        align-items: center;
    }
}

</style>