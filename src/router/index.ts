import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router';
import { usePermissStore } from '../store/permiss';
import Home from '../views/home.vue';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/dashboard',
    },
    {
        path: '/',
        name: 'Home',
        component: Home,
        children: [
            {
                path: '/dashboard',
                name: 'dashboard',
                meta: {
                    title: '系统首页',
                    permiss: '1',
                },
                component: () => import(/* webpackChunkName: "dashboard" */ '../views/dashboard.vue'),
            },
            {
                path: '/commonUser',
                name: 'commonUser',
                meta: {
                    title: '普通用户',
                    permiss: '2',
                },
                component: () => import('../views/users/commonUser.vue'),
            },
            {
                path: '/worker',
                name: 'worker',
                meta: {
                    title: '维修工',
                    permiss: '2',
                },
                component: () => import('../views/users/worker.vue'),
            },
            {
                path: '/blockManager',
                name: 'blockManager',
                meta: {
                    title: '区域管理员',
                    permiss: '2',
                },
                component: () => import('../views/users/blockManager.vue'),
            },
            {
                path: '/maintenance',
                name: 'maintenance',
                meta: {
                    title: '维修工单',
                    permiss: '3',
                },
                component: () => import('../views/orders/maintenance.vue'),
            },
            {
                path: '/upkeep',
                name: 'upkeep',
                meta: {
                    title: '保养工单',
                    permiss: '3',
                },
                component: () => import('../views/orders/upkeep.vue'),
            },
            {
                path: '/view1',
                name: 'view1',
                meta: {
                    title: 'view1',
                    permiss: '4',
                },
                component: () => import('../views/accounts/view1.vue'),
            },
            {
                path: '/view2',
                name: 'view2',
                meta: {
                    title: 'view2',
                    permiss: '4',
                },
                component: () => import('../views/accounts/view2.vue'),
            },
            {
                path: '/view3',
                name: 'view3',
                meta: {
                    title: 'view3',
                    permiss: '4',
                },
                component: () => import('../views/accounts/view3.vue'),
            },
            {
                path: '/fittings-management',
                name: 'fittings-management',
                meta: {
                    title: '配件管理',
                    permiss: '5',
                },
                component: () => import('../views/fittings/fittings-management.vue'),
            },
            {
                path: '/repair-shop',
                name: 'repair-shop',
                meta: {
                    title: '维修厂管理',
                    permiss: '6',
                },
                component: () => import('../views/repair-shops/repair-shop.vue'),
            },
            {
                path: '/permission',
                name: 'permission',
                meta: {
                    title: '权限管理',
                    permiss: '7',
                },
                component: () => import('../views/permissions/permission.vue'),
            },
        ],
    },
    {
        path: '/login',
        name: 'Login',
        meta: {
            title: '登录',
        },
        component: () => import('../views/login.vue'),
    },
    {
        path: '/403',
        name: '403',
        meta: {
            title: '没有权限',
        },
        component: () => import('../views/403.vue'),
    },
    {
        path: '/404',
        name: '404',
        meta: {
            title: '页面不存在',
        },
        component: () => import('../views/404.vue'),
    },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    document.title = `${to.meta.title}`;
    const role = localStorage.getItem('ms_username');
    const permiss = usePermissStore();
    if (!role && to.path != '/login') {
        next('/login');
    } else if (to.meta.permiss && !permiss.key.includes(to.meta.permiss)) {
        // 如果没有权限，则进入403
        next('/403');
    } else if (!to.name) {
        // 如果路径不存在，则进入404
        next('/404');
    } else {
        next();
    }
});

export default router;
