import { Monitor, Menu, UserFilled, HomeFilled, Avatar, Management, GoodsFilled, Shop, Help, Coin, TakeawayBox, } from "@element-plus/icons-vue";
import { RouteRecordRaw } from "vue-router";
import useUserStore from "@/store/modules/user";
import { getToken } from "./token";
import notification from "./notification";
import router from "@/router";

export const staticRoutes: RouteRecordRaw[] = [
    {
        name: "Login",
        path: "/login",
        component: () => import('@/pages/Login.vue'),
        meta: {
            title: "Login",
        },
        beforeEnter: async (to, from, next) => {
            const token = getToken();

            token ? next({ name: "Layout" }) : next();
        },
    },
    {
        name: "Layout",
        path: "/",
        component: () => import('@/components/Layout.vue'),
        redirect: { name: "Home" },
        meta: {
            title: "Layout",
            icon: Menu,
        },
        children: [
            {
                name: "Home",
                path: "home",
                component: () => import('@/pages/Home.vue'),
                meta: {
                    title: "Home",
                    icon: HomeFilled,
                    useLayout: true,
                },
            },
        ],
        beforeEnter: async (to, from, next) => {
            const userStore = useUserStore();
            const token = getToken();

            if (token) {
                try {
                    if (!userStore.user.id) {
                        await userStore.getUser();
                        next({ ...to, replace: true });
                    }
                    else {
                        next();
                    }
                } catch (error) {
                    notification.error(error);

                    next({ name: "Login" });
                }
            } else {
                next({ name: "Login" });
            }
        },
    },
];

export const asyncRoutes: RouteRecordRaw[] = [
    {
        name: "Screen",
        path: "screen",
        component: () => import('@/pages/Screen.vue'),
        meta: {
            title: "Statistic Screen",
            icon: Monitor,
            useLayout: false,
            permissionName: "view_statistics",
        },
    },
    {
        name: "Acl",
        path: "acl",
        redirect: { name: "Acl-User" },
        meta: {
            title: "Access Management",
            icon: Lock,
            useLayout: true,
        },
        children: [
            {
                name: "Acl-User",
                path: "user",
                component: () => import('@/pages/Acl/User.vue'),
                meta: {
                    title: "User Management",
                    icon: UserFilled,
                    permissionName: "manage_users",
                },
            },
            {
                name: "Acl-Role",
                path: "role",
                component: () => import('@/pages/Acl/Role.vue'),
                meta: {
                    title: "Role Management",
                    icon: Avatar,
                    permissionName: "manage_roles",
                },
            },
            {
                name: "Acl-Permission",
                path: "permission",
                component: () => import('@/pages/Acl/Permission.vue'),
                meta: {
                    title: "Permission Management",
                    icon: Management,
                    permissionName: "manage_permissions",
                },
            },
        ],
    },
    {
        name: "Product",
        path: "product",
        redirect: { name: "Product-Trademark" },
        meta: {
            title: "Product Management",
            icon: GoodsFilled,
            useLayout: true,
        },
        children: [
            {
                name: "Product-Trademark",
                path: "trademark",
                component: () => import('@/pages/Product/Trademark.vue'),
                meta: {
                    title: "Trademark Management",
                    icon: Shop,
                    permissionName: "manage_trademarks",
                },
            },
            {
                name: "Product-Attribute",
                path: "attribute",
                component: () => import('@/pages/Product/Attribute.vue'),
                meta: {
                    title: "Attribute Management",
                    icon: Help,
                    permissionName: "manage_attributes",
                },
            },
            {
                name: "SPU",
                path: "spu",
                component: () => import('@/pages/Product/SPUMng.vue'),
                meta: {
                    title: "SPU Management",
                    icon: Coin,
                    permissionName: "manage_spu",
                },
            },
            {
                name: "SKU",
                path: "sku",
                component: () => import('@/pages/Product/SKUMng.vue'),
                meta: {
                    title: "SKU Management",
                    icon: TakeawayBox,
                    permissionName: "manage_sku",
                },
            },
        ],
    },
];

export const notFoundRoutes: RouteRecordRaw = {
    path: "/:pathMatch(.*)*",
    component: () => import('@/components/NotFound.vue'),
    meta: {
        title: "404",
    },
};

export const generateRoutes = async (permissions: string[]) => {
  
    if (permissions.length > 0) {
        asyncRoutes.forEach(route => {
            router.addRoute('Layout', route);
        })
    }

    router.addRoute(notFoundRoutes);
    // await router.replace(router.currentRoute.value.fullPath)
    console.log(router.getRoutes());
}
