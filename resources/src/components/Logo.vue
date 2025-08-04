<template>
    <div class="logo">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZTp-Ojik8xQqnqAd6cUwe2EnkdBRz4Tgd3w&s" alt="logo">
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
    padding: 10px;
    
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