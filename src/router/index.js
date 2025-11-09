import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/login",
            name: "login",
            component: () => import("@/pages/AuthPage.vue"),
            meta: { requiresAuth: false },
        },
        {
            path: "/registration",
            name: "registration",
            component: () => import("@/pages/RegistPage.vue"),
            meta: { requiresAuth: false },
        },
        {
            path: "/",
            name: "laba2",
            component: () => import("@/pages/NewsPage.vue"),
            meta: { requiresAuth: true },
        },
        {
            path: "/chat",
            name: "chat",
            component: () => import("@/pages/ChatPage.vue"),
            meta: { requiresAuth: true },
        },
        {
            path: "/post/:id",
            name: "post",
            component: () => import("@/pages/post/[id].vue"),
            meta: { requiresAuth: true },
        }
    ]
});

router.beforeEach((to, from, next) => {
    const isLoggedIn = localStorage.getItem('token')

    if (!isLoggedIn && to.name !== 'login' && to.name !== 'registration') {
        next({ name: 'login', query: { redirect: to.fullPath } })
    } else if (isLoggedIn && (to.name === 'login' || to.name === 'registration')) {
        next({ name: 'laba2' })
    } else {
        next()
    }
})
export default router;