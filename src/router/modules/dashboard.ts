// src/router/modules/dashboard.ts
import DefaultLayout from '@/layouts/DefaultLayout.vue'

export default [
    {
        path: '/',
        component: DefaultLayout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'DashboardHome',
                component: () => import('@/views/dashboard/index.vue'),
                meta: { title: '控制台首页' }
            },
        ]
    }
]