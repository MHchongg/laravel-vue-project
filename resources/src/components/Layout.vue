<template>
    <div class="layout-container">
        <div class="layout-slider">
            <Logo/>

            <el-scrollbar class="scrollbar">
                <el-menu background-color="#001529" text-color="white" :default-active="router.currentRoute.value.name">
                    <Menu :menuList="layoutRoute"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>

        <div class="layout-tabbar">
            <Tabbar></Tabbar>
        </div>

        <div class="layout-main">
            <router-view v-slot="{ Component }">
                <transition name="fade">
                    <component :is="Component" />
                </transition>
            </router-view>
        </div>
    </div>
</template>

<script lang="ts" setup>

import Logo from './Logo.vue';
import Menu from './Menu.vue';
import Tabbar from './Tabbar.vue';
import router from '@/router';

const layoutRoute = router.options.routes.filter((route) => route.name === 'Layout' || route.name === 'Screen' || route.name === 'Acl' || route.name === 'Product');

</script>

<style lang="scss" scoped>

.layout-container {
    width: 100%;
    height: 100vh;

    .layout-slider {
        width: $base-menu-width;
        height: 100vh;
        background: $base-menu-background;

        .scrollbar {
            width: 100%;
            height: calc(100vh - $base-menu-logo-height);

            .el-menu {
                border-right: none;
            }
        }
    }

    .layout-tabbar {
        position: fixed;
        width: calc(100% - $base-menu-width);
        height: $base-tabbar-height;
        top: 0;
        left: $base-menu-width;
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