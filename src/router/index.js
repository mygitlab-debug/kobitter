import { createRouter, createWebHistory } from 'vue-router'

// 路由组件
import Home from '../views/Home.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/product/:type?',
        name: 'Product',
        component: () => import('../views/product.vue')
    }
]

const router = createRouter({
    history: createWebHistory(), // history 模式
    routes
})

export default router