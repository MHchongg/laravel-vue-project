import { defineStore } from "pinia";
import { login } from "@/api/auth";
import { LoginForm, AuthState } from "@/types/auth";
import { setToken, getToken } from "@/utils/token";

const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        token: getToken(),
    }),

    actions: {
        async login(data: LoginForm) {
            const response = await login(data);
            this.token = response.token;
            setToken(response.token);
        }
    },

    getters: {

    }
});

export default useAuthStore;