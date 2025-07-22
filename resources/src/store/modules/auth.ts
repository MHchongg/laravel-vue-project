import { defineStore } from "pinia";
import { login, logout } from "@/api/auth";
import { LoginForm, AuthState } from "@/types/auth";
import { setToken, getToken, removeToken } from "@/utils/token";
import { resetAllStores } from "@/utils/store";

const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        token: getToken(),
    }),

    actions: {
        async login(data: LoginForm) {
            const response = await login(data);
            this.token = response.token;
            setToken(response.token);
        },

        async logout() {
            await logout();
            resetAllStores();
            removeToken();
        }
    },

    getters: {

    }
});

export default useAuthStore;