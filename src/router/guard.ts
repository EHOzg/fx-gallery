import router from './index'
import { useUserStore } from '@/stores/user'

router.beforeEach((to, _from, next) => {
    const userStore = useUserStore()

    if (to.meta.title) {
        document.title = `${to.meta.title} - MyApp`
    }

    if (to.meta.requiresAuth && !userStore.isLogin) {
        next('/login')
    }

    else if (to.meta.noAuth && userStore.isLogin) {
        next('/')
    }
    else {
        next()
    }
})