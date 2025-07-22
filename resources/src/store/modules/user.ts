import { getUser } from "@/api/user";
import { UserState } from "@/types/user";
import { defineStore } from "pinia";

const useUserStore = defineStore('user', {
    state: (): UserState => ({
        user: {
            id: null,
            name: "",
            email: "",
            created_at: null,
        }
    }),

    actions: {
        async getUser() {
            const response = await getUser();
            this.user = response.user;
        }
    },

    getters: {
        
    }
});

export default useUserStore;