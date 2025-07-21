<template>
    <div v-if="router.currentRoute.value.meta?.useLayout" class="layout-container">
        <div class="layout-slider" :class="{'is-collapse': settingStore.isCollapse }">
            <Logo/>

            <el-scrollbar class="scrollbar">
                <el-menu :collapse="settingStore.isCollapse" background-color="#001529" text-color="white" :default-active="router.currentRoute.value.name">
                    <Menu :menuList="layoutRoute"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>

        <div class="layout-tabbar" :class="{'is-collapse': settingStore.isCollapse }">
            <Tabbar></Tabbar>
        </div>

        <div class="layout-main" :class="{'is-collapse': settingStore.isCollapse }">
            <router-view v-slot="{ Component }">
                <transition name="fade">
                    <component :is="Component" v-if="refreshFlag" />
                </transition>
            </router-view>
        </div>
    </div>

    <router-view v-else />
</template>

<script lang="ts" setup>

import Logo from './Logo.vue';
import Menu from './Menu.vue';
import Tabbar from './Tabbar.vue';
import router from '@/router';
import useSettingStore from '@/store/modules/setting';
import { ref, watch, nextTick } from 'vue';

const settingStore = useSettingStore();

const layoutRoute = router.options.routes.find((route) => route.name === 'Layout')?.children || [];

const refreshFlag = ref(true);

watch(() => settingStore.refresh, () => {
    refreshFlag.value = false;
    nextTick(() => {
        refreshFlag.value = true;
    });
});

</script>

<style lang="scss" scoped>

.layout-container {
    width: 100%;
    height: 100vh;

    .layout-slider {
        width: $base-menu-width;
        height: 100vh;
        background: $base-menu-background;
        transition: all 0.3s;

        .scrollbar {
            width: 100%;
            height: calc(100vh - $base-menu-logo-height);

            .el-menu {
                border-right: none;
            }
        }

        &.is-collapse {
            width: $base-menu-min-width;
        }
    }

    .layout-tabbar {
        position: fixed;
        width: calc(100% - $base-menu-width);
        height: $base-tabbar-height;
        top: 0;
        left: $base-menu-width;
        transition: all 0.3s;

        &.is-collapse {
            width: calc(100vw - $base-menu-min-width);
            left: $base-menu-min-width;
        }
    }

    .layout-main {
        position: absolute;
        width: calc(100% - $base-menu-width);
        height: calc(100vh - $base-tabbar-height);
        background: lightblue;
        left: $base-menu-width;
        top: $base-tabbar-height;
        padding: 20px;
        overflow: auto;
        transition: all 0.3s;

        &.is-collapse {
            width: calc(100vw - $base-menu-min-width);
            left: $base-menu-min-width;
        }
    }
}

.fade-enter-from {
    opacity: 0;
    transform: scale(0);
}

.fade-enter-active {
    transition: all .3s;
}

.fade-enter-to {
    opacity: 1;
    transform: scale(1);
}

</style>