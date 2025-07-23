<template>
    <div class="tabbar">
        <div class="tabbar-left">
            <el-icon style="margin-right: 10px; cursor: pointer;" @click="toggleTabbar">
                <component :is="settingStore.isCollapse ? Fold : Expand"></component>
            </el-icon>

            <el-breadcrumb :separator-icon="ArrowRight">
                <el-breadcrumb-item v-for="route in router.currentRoute.value.matched.slice(1)" :key="route.name" :to="{ name: route.name }">
                    <el-icon v-if="route.meta.icon">
                        <component :is="route.meta.icon"></component>
                    </el-icon>
                    <span style="margin: 0 3px;">{{ route.meta.title || route.name }}</span>
                </el-breadcrumb-item>
            </el-breadcrumb>
        </div>

        <div class="tabbar-right">
            <el-button size="small" :icon="Refresh" circle @click="refresh"></el-button>
            <el-button size="small" :icon="FullScreen" circle @click="toggleFullScreen"></el-button>
            <el-button size="small" :icon="Setting" circle></el-button>

            <img src="@/assets/images/logo.jpg" alt="avatar" style="width: 24px; height: 24px; margin: 0 10px; border-radius: 50%;">

            <el-dropdown>
                <span class="el-dropdown-link">
                    {{ userStore.user.name }}
                    <el-icon class="el-icon--right">
                        <ArrowDown/>
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item @click="logout">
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
import useUserStore from '@/store/modules/user';
import useAuthStore from '@/store/modules/auth';
import router from '@/router';
import axios from 'axios';
import { ElNotification } from 'element-plus';

const settingStore = useSettingStore();
const userStore = useUserStore();
const authStore = useAuthStore();

const toggleTabbar = () => {
    settingStore.isCollapse = !settingStore.isCollapse;
}

const refresh = () => {
    settingStore.refresh = !settingStore.refresh;
}

const toggleFullScreen = () => {
    const isFullScreen = document.fullscreenElement;
    isFullScreen ? document.exitFullscreen() : document.documentElement.requestFullscreen();
}

const logout = async () => {
    try {
        await authStore.logout();
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            ElNotification({
                type: 'error',
                message: error.response?.data?.message || "Failed to logout. Redirect user to login"
            });
        }
    }
    finally {
        router.push({ name: 'Login' });
    }
}

</script>

<style lang="scss" scoped>

.tabbar {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    background-image: linear-gradient(to right, white, whitesmoke, white);
    box-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;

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