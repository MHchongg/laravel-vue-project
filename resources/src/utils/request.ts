import axios from "axios";
import { getToken, removeToken } from "./token";
import { ElMessageBox } from "element-plus";
import { resetAllStores } from "./store";
import router from "@/router";
import nProgress from "nprogress";

const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
});

request.interceptors.request.use((config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
}, (error) => {
    throw error;
});

request.interceptors.response.use((response) => {
    return response.data;
}, (error) => {
    console.error(error);

    if (axios.isAxiosError(error)) {
        if (error.status === 401) {
            nProgress.done();
            ElMessageBox.alert('Your session is expired/invalid. Please login again.', 'Expired/Invalid session', {
                confirmButtonText: 'OK',
                center: true,
                type: 'warning',
                showClose: false,
                callback: () => {
                    resetAllStores();
                    removeToken();
                    router.push({ name: 'Login', query: { redirect: router.currentRoute.value.name as string } });
                }
            });

            // Pending promise, never resolve, 401 error status is only handled in axios response interceptor
            return new Promise(() => {});
        }
    }

    throw error;
});

export default request;