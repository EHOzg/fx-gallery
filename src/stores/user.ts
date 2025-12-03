// src/stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types/user'

export const useUserStore = defineStore(
    'user',
    () => {
        const token = ref<string>('')
        const userInfo = ref<UserInfo | null>(null)
        const permissions = ref<string[]>([])
        const roles = ref<string[]>([])

        const isLogin = computed(() => !!token.value)

        const hasPermission = (perm: string) =>
            permissions.value.includes(perm) || permissions.value.includes('admin')

        const hasRole = (role: string) => roles.value.includes(role)

        const login = (data: {
            token: string
            userInfo: UserInfo
            permissions?: string[]
            roles?: string[]
        }) => {
            token.value = data.token
            userInfo.value = data.userInfo
            permissions.value = data.permissions || []
            roles.value = data.roles || []

            localStorage.setItem('token', data.token)
            localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
            if (data.permissions) localStorage.setItem('permissions', JSON.stringify(data.permissions))
            if (data.roles) localStorage.setItem('roles', JSON.stringify(data.roles))
        }

        const logout = () => {
            token.value = ''
            userInfo.value = null
            permissions.value = []
            roles.value = []
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
            localStorage.removeItem('permissions')
            localStorage.removeItem('roles')
        }

        const init = () => {
            const savedToken = localStorage.getItem('token')
            const savedUserInfo = localStorage.getItem('userInfo')
            const savedPermissions = localStorage.getItem('permissions')
            const savedRoles = localStorage.getItem('roles')

            if (savedToken && savedUserInfo) {
                token.value = savedToken
                userInfo.value = JSON.parse(savedUserInfo)
                permissions.value = savedPermissions ? JSON.parse(savedPermissions) : []
                roles.value = savedRoles ? JSON.parse(savedRoles) : []
            }
        }

        return {
            token,
            userInfo,
            permissions,
            roles,
            isLogin,
            hasPermission,
            hasRole,
            login,
            logout,
            init,
        }
    },
    {
        persist: true,
    }
)