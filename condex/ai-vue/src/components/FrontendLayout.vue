<template>
    <div class="frontend-layout">
        <div class="navbar-container">
            <div class="brand-section">
                <div class="brand-logo">
                    <RobotIcon :size="30" />
                </div>
                <h1 class="brand-name">心理健康AI助手</h1>
            </div>
            <div class="nav-section">
                <router-link to="/" class="nav-link">首页</router-link>
                <router-link to="/consultation" class="nav-link" v-if="isLoggedIn"
                    >AI咨询</router-link
                >
                <router-link to="/emotion-diary" class="nav-link" v-if="isLoggedIn"
                    >情绪日记</router-link
                >
                <router-link to="/knowledge" class="nav-link">知识库</router-link>
                <el-button v-if="isLoggedIn" class="logout-btn" @click="handleLogout"
                    >退出登录</el-button
                >
                <template v-else>
                    <router-link to="/auth/login" class="nav-link">登录</router-link>
                    <router-link to="/auth/register" class="nav-link">
                        <el-button type="primary">注册</el-button>
                    </router-link>
                </template>
            </div>
        </div>
        <div class="main-content">
            <router-view></router-view>
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { logout } from '@/api/admin'
import { useRouter } from 'vue-router'
import RobotIcon from '@/components/RobotIcon.vue'

const router = useRouter()

const isLoggedIn = ref(false)

// 登出
const handleLogout = () => {
    logout().then(() => {
        // 清除缓存
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        // 跳转到登录页
        router.push('/auth/login')
    })
}

onMounted(() => {
    isLoggedIn.value = localStorage.getItem('token') !== null
})
</script>
<style scoped lang="scss">
.frontend-layout {
    background-color: #fff;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    .main-content {
        flex: 1;
        display: flex;
        min-height: 0;
    }
    .navbar-container {
        width: 100%;
        box-sizing: border-box;
        max-width: 1200px;
        margin: 0 auto;
        padding: 10px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .brand-section {
            display: flex;
            align-items: center;
            .brand-logo {
                width: 50px;
                height: 50px;
                border-radius: 14px;
                background: linear-gradient(135deg, #4a9c8c 0%, #3d8a7a 100%);
                color: #fff;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 6px 16px rgba(74, 156, 140, 0.28);
            }
            .brand-name {
                margin-left: 10px;
                font-size: 24px;
                font-weight: 600;
                color: #333;
            }
        }
        .nav-section {
            display: flex;
            align-items: center;
            gap: 40px;
            .nav-link {
                color: #4b5563;
                font-size: 16px;
                font-weight: 500;
                &:hover {
                    color: #4a90e2;
                }
            }
        }
    }
}
</style>
