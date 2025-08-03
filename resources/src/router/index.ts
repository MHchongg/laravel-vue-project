import { createRouter, createWebHistory } from "vue-router";
import nProgress from "nprogress";
import { staticRoutes } from "@/utils/router";

const router = createRouter({
    history: createWebHistory(),
    routes: staticRoutes,
    scrollBehavior() {
        return {
            left: 0,
            top: 0,
        }
    }
});

router.beforeEach((to, from, next) => {
    nProgress.start();
    document.title = `Laravel Vue Porject - ${to.meta.title}`;
    next();
});

router.afterEach((to, from) => {
    nProgress.done();
});

export default router;