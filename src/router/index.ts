import { createRouter, createWebHistory } from 'vue-router'

import DashboardRoutes from './modules/dashboard'
import AuthRoutes from './modules/auth'

const routes = [
    ...DashboardRoutes,
    ...AuthRoutes,
    {
        path: '/:catchAll(.*)',
        component: () => import('@/views/404/index.vue'),
        meta: { requiresAuth: true },

    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router