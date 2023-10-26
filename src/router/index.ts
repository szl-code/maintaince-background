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
                    permiss: '3',
                },
                component: () => import('../views/users/commonUser.vue'),
            },
            {
                path: '/manageWorker',
                name: 'manageWorker',
                meta: {
                    title: '工程师管理',
                    permiss: '4',
                },
                component: () => import('../views/users/manageWorker.vue'),
            },
            {
                path: '/workerVerify',
                name: 'workerVerify',
                meta: {
                    title: '工程师审核',
                    permiss: '5',
                },
                component: () => import('../views/users/workerVerify.vue'),
            },
            {
                path: '/blockManager',
                name: 'blockManager',
                meta: {
                    title: '区域经理',
                    permiss: '6',
                },
                component: () => import('../views/users/blockManager.vue'),
            },
            {
                path: '/maintenance',
                name: 'maintenance',
                meta: {
                    title: '维修工单',
                    permiss: '8',
                },
                component: () => import('../views/orders/maintenance.vue'),
            },
            {
                path: '/upkeep',
                name: 'upkeep',
                meta: {
                    title: '保养工单',
                    permiss: '9',
                },
                component: () => import('../views/orders/upkeep.vue'),
            },
            {
                path: '/account',
                name: 'account',
                meta: {
                    title: '账目相关',
                    permiss: '10',
                },
                component: () => import('../views/accounts/account.vue'),
            },
            {
                path: '/fittingsManagement',
                name: 'fittingsManagement',
                meta: {
                    title: '配件管理',
                    permiss: '11',
                },
                component: () => import('../views/fittings/fittingsManagement.vue'),
            },
            {
                path: '/repairShop',
                name: 'repairShop',
                meta: {
                    title: '维修厂管理',
                    permiss: '12',
                },
                component: () => import('../views/repair-shops/repairShop.vue'),
            },
            {
                path: '/brandsManagement',
                name: 'brandsManagement',
                meta: {
                    title: '品牌管理',
                    permiss: '14',
                },
                component: () => import('../views/fittings/brandsManagement.vue'),
            },
            {
                path: '/typesManagement',
                name: 'typesManagement',
                meta: {
                    title: '分类管理',
                    permiss: '15',
                },
                component: () => import('../views/fittings/typesManagement.vue'),
            },
            {
                path: '/userPerson',
                name: 'userPerson',
                meta: {
                    title: '个人中心',
                    permiss: '16',
                },
                component: () => import('../views/users/userPerson.vue'),
            },

            {
                path: '/permission',
                name: 'permission',
                meta: {
                    title: '权限管理',
                    permiss: '17',
                },
                component: () => import('../views/permissionsAndRoles/permission.vue'),
            },
            {
                path: '/role',
                name: 'role',
                meta: {
                    title: '角色管理',
                    permiss: '18',
                },
                component: () => import('../views/permissionsAndRoles/role.vue'),
            },
        ],
    },
    {
        path: '/login',
        name: 'login',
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
