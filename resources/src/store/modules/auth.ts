import { defineStore } from "pinia";
import { LoginForm } from "@/types/auth";
import { setToken, removeToken } from "@/utils/token";
import { resetAllStores } from "@/utils/store";
import authAPI from "@/api/auth";

const useAuthStore = defineStore('auth', {
    state: () => ({

    }),

    actions: {
        async login(data: LoginForm) {
            const response = await authAPI.login(data);
            setToken(response.token);
        },

        async logout() {
            await authAPI.logout();
            resetAllStores();
            removeToken();
        }
    },

    getters: {

    }
});

export default useAuthStore;