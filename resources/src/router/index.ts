import { createRouter, createWebHistory } from "vue-router";
import { HomeFilled, Menu, Monitor, Lock, UserFilled, Avatar, Management, Shop, GoodsFilled, Help, Coin, TakeawayBox } from "@element-plus/icons-vue";
import useUserStore from "@/store/modules/user";
import nProgress from "nprogress";
import { getToken } from "@/utils/token";
import notification from "@/utils/notification";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            name: 'Login',
            path: '/login',
            component: () => import('@/pages/Login.vue'),
            meta: {
                title: 'Login',
            },
            beforeEnter: async (to, from, next) => {
                const token = getToken();

                token ? next({ name: 'Layout' }) : next();
            }
        },
        {
            name: 'Layout',
            path: '/',
            component: () => import('@/components/Layout.vue'),
            redirect: { name: 'Home' },
            meta: {
                title: 'Layout',
                icon: Menu,
            },
            children: [
                {
                    name: 'Home',
                    path: 'home',
                    component: () => import('@/pages/Home.vue'),
                    meta: {
                        title: 'Home',
                        icon: HomeFilled,
                        useLayout: true,
                    },
                },
                {
                    name: 'Screen',
                    path: 'screen',
                    component: () => import('@/pages/Screen.vue'),
                    meta: {
                        title: 'Statistic Screen',
                        icon: Monitor,
                        useLayout: false,
                    }
                },
                {
                    name: 'Acl',
                    path: 'acl',
                    redirect: { name: 'Acl-User' },
                    meta: {
                        title: 'Access Management',
                        icon: Lock,
                        useLayout: true,
                    },
                    children: [
                        {
                            name: 'Acl-User',
                            path: 'user',
                            component: () => import('@/pages/Acl/User.vue'),
                            meta: {
                                title: 'User Management',
                                icon: UserFilled,
                            }
                        },
                        {
                            name: 'Acl-Role',
                            path: 'role',
                            component: () => import('@/pages/Acl/Role.vue'),
                            meta: {
                                title: 'Role Management',
                                icon: Avatar,
                            }
                        },
                        {
                            name: 'Acl-Permission',
                            path: 'permission',
                            component: () => import('@/pages/Acl/Permission.vue'),
                            meta: {
                                title: 'Permission Management',
                                icon: Management,
                            }
                        },
                    ]
                },
                {
                    name: 'Product',
                    path: 'product',
                    redirect: { name: 'Product-Trademark' },
                    meta: {
                        title: 'Product Management',
                        icon: GoodsFilled,
                        useLayout: true,
                    },
                    children: [
                        {
                            name: 'Product-Trademark',
                            path: 'trademark',
                            component: () => import('@/pages/Product/Trademark.vue'),
                            meta: {
                                title: 'Trademark Management',
                                icon: Shop,
                            }
                        },
                        {
                            name: 'Product-Attribute',
                            path: 'attribute',
                            component: () => import('@/pages/Product/Attribute.vue'),
                            meta: {
                                title: 'Attribute Management',
                                icon: Help,
                            }
                        },
                        {
                            name: 'SPU',
                            path: 'spu',
                            component: () => import('@/pages/Product/SPUMng.vue'),
                            meta: {
                                title: 'SPU Management',
                                icon: Coin,
                            }
                        },
                        {
                            name: 'SKU',
                            path: 'sku',
                            component: () => import('@/pages/Product/SKUMng.vue'),
                            meta: {
                                title: 'SKU Management',
                                icon: TakeawayBox,
                            }
                        },
                    ],
                },
            ],
            beforeEnter: async (to, from, next) => {
                const userStore = useUserStore();
                const token = getToken();

                if (token) {
                    try {
                        await userStore.getUser();
                        next();
                    }
                    catch (error) {
                        notification.error(error);

                        next({ name: 'Login' });
                    }
                }
                else {
                    next({ name: 'Login' });
                }
            }
        },
        {
            path: '/:pathMatch(.*)*',
            component: () => import('@/components/NotFound.vue'),
            meta: {
                title: '404',
            }
        }
    ],
    scrollBehavior() {
        return {
            left: 0,
            top: 0,
        }
    }
});

router.beforeEach((to, from, next) => {
    document.title = `Laravel Vue Porject - ${to.meta.title}`;
    nProgress.start();
    next();
});

router.afterEach((to, from) => {
    nProgress.done();
});

export default router;