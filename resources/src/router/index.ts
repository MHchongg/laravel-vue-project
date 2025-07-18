import { createRouter, createWebHistory } from "vue-router";
import Login from "@/pages/Login.vue";
import Home from "@/pages/Home.vue";
import NotFound from "@/components/NotFound.vue";
import Layout from "@/components/Layout.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            name: 'Login',
            path: '/login',
            component: Login
        },
        {
            name: 'Layout',
            path: '/',
            component: Layout
        },
        {
            path: '/:pathMatch(.*)*',
            component: NotFound
        }
    ],
    scrollBehavior() {
        return {
            left: 0,
            top: 0,
        }
    }
});

export default router;