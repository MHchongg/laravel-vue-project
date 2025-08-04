<template>
    <div>
        <el-card>
            <div class="box">
                <img src="https://cdn.dribbble.com/userupload/10981129/file/original-053ba8727197c4297c92fa13ac01ffb2.gif" alt="" class="avatar">
                <div class="bottom">
                    <h3 class="title">Welcome Back {{ userStore.user.name }}</h3>
                    <p class="sub-title">Laravel Vue Project</p>
                </div>
            </div>
        </el-card>

        <div class="bottoms">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/010/925/820/small_2x/colorful-welcome-design-template-free-vector.jpg" alt="welcome" width="750px" height="400px">
        </div>
    </div>
</template>

<script lang="ts" setup>

import useUserStore from '@/store/modules/user';

const userStore = useUserStore();

</script>

<style lang="scss" scoped>

.box {
    display: flex;

    .avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
    }

    .bottom {
        margin-left: 20px;
    
         .title {
            font-size: 30px;
            margin-bottom: 30px;
            font-weight: 900;
        }

        .sub-title {
            font-style: italic;
            color: skyblue;
        }
    }
}

.bottoms {
    display: flex;
    justify-content: center;
    margin-top: 10px;
}

</style>