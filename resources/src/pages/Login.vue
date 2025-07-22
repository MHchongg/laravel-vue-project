<template>
    <div class="login-container">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>

            <el-col :span="12" :xs="24">
                <el-form class="login-form" :model="loginForm" :rules="rules" ref="loginFormRef">
                    <h1>Hello</h1>
                    <h2>
                        Welcome to Laravel Vue Project
                    </h2>

                    <el-form-item prop="email">
                        <el-input type="email" :prefix-icon="User" v-model="loginForm.email"></el-input>
                    </el-form-item>

                    <el-form-item prop="password">
                        <el-input type="password" :prefix-icon="Lock" show-password v-model="loginForm.password"></el-input>
                    </el-form-item>

                    <el-form-item>
                        <el-button :loading="loginLoading" class="login-btn" type="primary" size="default" @click="login">Login</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </div>
</template>

<script lang="ts" setup>

import { User, Lock } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import useAuthStore from '@/store/modules/auth';
import router from '@/router';
import axios from 'axios';
import { ElNotification, FormInstance, FormRules } from 'element-plus';

const authStore = useAuthStore();

const loginLoading = ref(false);

const loginForm = reactive({
    email: "",
    password: "",
});

const loginFormRef = ref<FormInstance>();

const rules: FormRules = {
  email: [
    { required: true, message: 'Please input your email', trigger: 'change' },
    { type: 'email', trigger: 'change' },
  ],
  password: [
    { required: true, message: 'Please input your password', trigger: 'change' },
    { min: 6, trigger: 'change' },
  ]
};

const login = async () => {
    if (!loginFormRef.value) return;

    await loginFormRef.value.validate(async (valid) => {
        if (valid) {
            loginLoading.value = true;

            try {
                await authStore.login(loginForm);
                const routeName = router.currentRoute.value.query?.redirect || 'Home'

                router.push({ name: routeName as string });
                ElNotification({
                    type: 'success',
                    message: 'Login successfully',
                });
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    // Validation error
                    if (error.status === 422) {
                        ElNotification({
                            type: 'error',
                            message: error.response?.data.message ?? "Invalid input"
                        });
                    }
                }
            }
            finally {
                loginLoading.value = false;
            }
        }
    });
}

</script>

<style lang="scss" scoped>

.login-container {
    width: 100%;
    height: 100vh;
    background: url('@/assets/images/background.jpg') no-repeat;
    background-size: cover;

    .login-form {
        position: relative;
        width: 80%;
        top: 30vh;
        background: url('@/assets/images/login_form.png') no-repeat;
        background-size: cover;
        padding: 40px;

        h1 {
            color: white;
            font-size: 40px;
        }

        h2 {
            font-size: 20px;
            color: white;
            margin: 20px 0;
        }

        .login-btn {
            width: 100%;
        }
    }
}

</style>