import { createRouter, createWebHistory } from "vue-router";
import Login from "@/pages/Login.vue";
import Home from "@/pages/Home.vue";
import NotFound from "@/components/NotFound.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            name: 'login',
            path: '/login',
            component: Login
        },
        {
            name: 'home',
            path: '/',
            component: Home
        },
        {
            name: '404',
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