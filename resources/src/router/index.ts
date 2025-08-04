import { createRouter, createWebHistory } from "vue-router";
import { HomeFilled, Menu, Monitor, Lock, UserFilled, Avatar, Management, Shop, GoodsFilled, Help, Coin, TakeawayBox } from "@element-plus/icons-vue";
import useUserStore from "@/store/modules/user";
import nProgress from "nprogress";
import { getToken } from "@/utils/token";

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
                        permissionName: 'view_statistics',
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
                                permissionName: 'manage_users',
                            }
                        },
                        {
                            name: 'Acl-Role',
                            path: 'role',
                            component: () => import('@/pages/Acl/Role.vue'),
                            meta: {
                                title: 'Role Management',
                                icon: Avatar,
                                permissionName: 'manage_roles',
                            }
                        },
                        {
                            name: 'Acl-Permission',
                            path: 'permission',
                            component: () => import('@/pages/Acl/Permission.vue'),
                            meta: {
                                title: 'Permission Management',
                                icon: Management,
                                permissionName: 'manage_permissions',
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
                                permissionName: 'manage_trademarks',
                            }
                        },
                        {
                            name: 'Product-Attribute',
                            path: 'attribute',
                            component: () => import('@/pages/Product/Attribute.vue'),
                            meta: {
                                title: 'Attribute Management',
                                icon: Help,
                                permissionName: 'manage_attributes',
                            }
                        },
                        {
                            name: 'SPU',
                            path: 'spu',
                            component: () => import('@/pages/Product/SPUMng.vue'),
                            meta: {
                                title: 'SPU Management',
                                icon: Coin,
                                permissionName: 'manage_spu',
                            }
                        },
                        {
                            name: 'SKU',
                            path: 'sku',
                            component: () => import('@/pages/Product/SKUMng.vue'),
                            meta: {
                                title: 'SKU Management',
                                icon: TakeawayBox,
                                permissionName: 'manage_spu',
                            }
                        },
                    ],
                },
            ],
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

router.beforeEach(async (to, from, next) => {
    document.title = `Laravel Vue Porject - ${to.meta.title}`;
    nProgress.start();

    const userStore = useUserStore();
    const token = getToken();

    if (to.name === 'Login') {
        token ? next({ name: 'Layout' }) : next();
        return;
    }

    // Layout route and its children need to be authenticated
    if (to.matched.some(r => r.name === 'Layout')) {
        try {
            if (token) {
                if (!userStore.user.id) {
                    await userStore.getUser();
                }

                if (to.meta.permissionName) {
                    if (userStore.user.permissions?.includes(to.meta.permissionName as string)) {
                        next();
                        return;
                    }
                    else {
                        next({ name: 'Home' });
                        return;
                    }
                }
                else {
                    next();
                    return;
                }
            }
            else {
                throw new Error();
            }
        }
        catch (error) {
            next({ name: 'Login' });
            return;
        }
    }

    next();
});

router.afterEach((to, from) => {
    nProgress.done();
});

export default router;