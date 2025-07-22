import { createRouter, createWebHistory } from "vue-router";
import Login from "@/pages/Login.vue";
import Home from "@/pages/Home.vue";
import NotFound from "@/components/NotFound.vue";
import Layout from "@/components/Layout.vue";
import { HomeFilled, Menu, Monitor, Lock, UserFilled, Avatar, Management, Shop, GoodsFilled, Help, Coin, TakeawayBox } from "@element-plus/icons-vue";
import Screen from "@/pages/Screen.vue";
import User from "@/pages/Acl/User.vue";
import Role from "@/pages/Acl/Role.vue";
import Permission from "@/pages/Acl/Permission.vue";
import Trademark from "@/pages/Product/Trademark.vue";
import Attribute from "@/pages/Product/Attribute.vue";
import SPUMng from "@/pages/Product/SPUMng.vue";
import SKUMng from "@/pages/Product/SKUMng.vue";
import useUserStore from "@/store/modules/user";
import axios from "axios";
import { ElNotification } from "element-plus";
import nProgress from "nprogress";
import { getToken } from "@/utils/token";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            name: 'Login',
            path: '/login',
            component: Login,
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
            component: Layout,
            redirect: { name: 'Home' },
            meta: {
                title: 'Layout',
                icon: Menu,
            },
            children: [
                {
                    name: 'Home',
                    path: 'home',
                    component: Home,
                    meta: {
                        title: 'Home',
                        icon: HomeFilled,
                        useLayout: true,
                    },
                },
                {
                    name: 'Screen',
                    path: 'screen',
                    component: Screen,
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
                            component: User,
                            meta: {
                                title: 'User Management',
                                icon: UserFilled,
                            }
                        },
                        {
                            name: 'Acl-Role',
                            path: 'role',
                            component: Role,
                            meta: {
                                title: 'Role Management',
                                icon: Avatar,
                            }
                        },
                        {
                            name: 'Acl-Permission',
                            path: 'permission',
                            component: Permission,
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
                            component: Trademark,
                            meta: {
                                title: 'Trademark Management',
                                icon: Shop,
                            }
                        },
                        {
                            name: 'Product-Attribute',
                            path: 'attribute',
                            component: Attribute,
                            meta: {
                                title: 'Attribute Management',
                                icon: Help,
                            }
                        },
                        {
                            name: 'SPU',
                            path: 'spu',
                            component: SPUMng,
                            meta: {
                                title: 'SPU Management',
                                icon: Coin,
                            }
                        },
                        {
                            name: 'SKU',
                            path: 'sku',
                            component: SKUMng,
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
                        if (axios.isAxiosError(error)) {
                            ElNotification({
                                type: 'error',
                                message: error.response?.data?.message || 'Failed to get user info'
                            });
                        }
                        else {
                            ElNotification({
                                type: 'error',
                                message: 'Unexpected error occurred',
                            });
                        }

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
            component: NotFound,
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