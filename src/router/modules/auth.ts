// src/router/modules/auth.ts
import AuthLayout from '@/layouts/AuthLayout.vue'

export default [
    {
        path: '/login',
        component: AuthLayout,
        children: [
            {
                path: '',
                name: 'Login',
                component: () => import('@/views/login/index.vue'),
                meta: { title: '登录', noAuth: true }
            }
        ]
    }
]