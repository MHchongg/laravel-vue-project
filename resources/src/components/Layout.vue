<template>
    <div class="layout-container">
        <div class="layout-slider">
            <Logo/>
        </div>

        <div class="layout-tabbar">

        </div>

        <div class="layout-main">

        </div>
    </div>
</template>

<script lang="ts" setup>

import Logo from './Logo.vue';

</script>

<style lang="scss" scoped>

.layout-container {
    width: 100%;
    height: 100vh;

    .layout-slider {
        width: $base-menu-width;
        height: 100vh;
        background: $base-menu-background;
    }

    .layout-tabbar {
        position: fixed;
        width: calc(100% - $base-menu-width);
        height: $base-tabbar-height;
        background: yellowgreen;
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

</style>