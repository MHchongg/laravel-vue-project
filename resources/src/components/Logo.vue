<template>
    <div class="logo">
        <img src="../../../public/MH.ico" alt="logo">
        <p>Laravel Vue Project</p>
    </div>
</template>

<style lang="scss" scoped>

.logo {
    width: 100%;
    height: $base-menu-logo-height;
    color: white;
    display: flex;
    align-items: center;
    padding: 20px;
    
    img {
        width: 40px;
        height: 40px;
    }

    p {
        font-size: $base-logo-title-font-size;
        margin-left: 5px;
    }
}

</style>