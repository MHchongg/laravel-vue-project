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
            <el-popover
                placement="bottom"
                title="Theme Setting"
                :width="300"
                trigger="hover"
            >
                <el-form>
                    <el-form-item label="Theme Color">
                        <el-color-picker v-model="color" :predefine="predefineColors" show-alpha :teleported="false" @change="changeThemeColor" />
                    </el-form-item>
                    <el-form-item label="Dark Mode">
                        <el-switch v-model="isDarkMode" :active-icon="Moon" :inactive-icon="Sunny" inline-prompt @change="switchMode" />
                    </el-form-item>
                </el-form>
                <template #reference>
                    <el-button size="small" :icon="Setting" circle></el-button>
                </template>
            </el-popover>

            <img src="https://cdn.dribbble.com/userupload/10981129/file/original-053ba8727197c4297c92fa13ac01ffb2.gif" alt="avatar" style="width: 24px; height: 24px; margin: 0 10px; border-radius: 50%;">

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

import { Expand, Fold, ArrowRight, Refresh, FullScreen, Setting, ArrowDown, Moon, Sunny } from '@element-plus/icons-vue';
import useSettingStore from '@/store/modules/setting';
import useUserStore from '@/store/modules/user';
import useAuthStore from '@/store/modules/auth';
import router from '@/router';
import notification from '@/utils/notification';
import { ref } from 'vue';

const settingStore = useSettingStore();
const userStore = useUserStore();
const authStore = useAuthStore();

const isDarkMode = ref<boolean>(false);
const color = ref('#409eff');
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
]);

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
        notification.error(error);
    }
    finally {
        router.push({ name: 'Login' });
    }
}

const switchMode = () => {
    const html = document.documentElement;

    isDarkMode.value ? html.className = "dark" : html.className = "";
}

const changeThemeColor = () => {
    const html = document.documentElement;
    html.style.setProperty('--el-color-primary', color.value);
}

</script>

<style lang="scss" scoped>

.tabbar {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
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