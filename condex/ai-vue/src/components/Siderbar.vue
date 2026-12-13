<template>
    <el-aside :width="isCollapsed ? '64px' : '264px'">
        <el-menu
            :collapse="isCollapsed"
            :collapse-transition="false"
            :default-active="route.path"
            router
            class="menu-style"
        >
            <div class="brand">
                <el-image
                    style="width: 50px; height: 50px"
                    :src="iconUrl"
                    alt="logo"
                    class="brand-logo"
                />
                <div v-show="!isCollapsed" class="info-card">
                    <h1 class="brand-title">心理健康ai助手</h1>
                    <p class="brand-subtitle">管理后台</p>
                </div>
            </div>
            <el-menu-item
                v-for="item in menuRoutes"
                :key="item.path"
                :index="item.path"
                @click="selectMenu(item)"
            >
                <el-icon><component :is="item.meta?.icon" /></el-icon>
                <span>{{ item.meta?.title }}</span>
            </el-menu-item>
        </el-menu>
    </el-aside>
</template>
<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import iconUrl from '@/images/机器人.png'

const isCollapsed = computed(() => useAdminStore().isCollapse)

const router = useRouter()
const route = useRoute()

const selectMenu = (key) => {
    console.log(key)
    const currentRoute = router.options.routes.find((r) => r.path === '/back')
    console.log()
    router.push(`${currentRoute.path}/${key.index}`)
}

// 找到 /back 布局路由，把它的子路由作为菜单项

const backRoute = router.options.routes.find((r) => r.path === '/back')
const menuRoutes = (backRoute?.children || []).map((child) => ({
    path: '/back/' + child.path,
    index: child.path,
    meta: child.meta
}))
</script>
<style lang="scss" scoped>
.menu-style {
    height: 100%;
    .brand {
        display: flex;
        align-items: center;
        padding: 10px;
        background-color: #fff;
        border-bottom: 1px solid #e5e7eb;
    }
    .brand-title {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 5px;
        color: #1f2937;
    }
    .brand-subtitle {
        font-size: 14px;
        color: #6b7280;
    }
}
</style>
