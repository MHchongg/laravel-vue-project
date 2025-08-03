import { UserState } from "@/types/user";
import { defineStore } from "pinia";
import userAPI from "@/api/user";
import { generateRoutes } from "@/utils/router";

const useUserStore = defineStore('user', {
    state: (): UserState => ({
        user: {
            id: null,
            name: "",
            email: "",
            created_at: null,
            updated_at: null,
            roles: [],
            permissions: [],
        }
    }),

    actions: {
        async getUser() {
            const response = await userAPI.getUser();
            this.user = response.user;
            await generateRoutes(response.user.permissions || []);
        }
    },

    getters: {
        
    }
});

export default useUserStore;