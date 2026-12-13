<template>
    <div class="container">
        <div class="title">
            <div class="back-home">
                <el-icon><Back /></el-icon>
                <span>返回首頁</span>
            </div>
            <div class="title-text">
                <h2>登錄您的賬戶</h2>
                <p>請輸入您的登錄信息</p>
            </div>
        </div>
        <div class="form-container">
            <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-position="top">
                <el-form-item label="用户名或邮箱" prop="username">
                    <el-input v-model="formData.username" size="large" placeholder="請輸入用戶名" />
                </el-form-item>
                <el-form-item label="密碼" prop="password">
                    <el-input
                        v-model="formData.password"
                        size="large"
                        placeholder="請輸入密碼"
                        type="password"
                        show-password
                    />
                </el-form-item>
                <el-button class="btn" size="large" type="primary" @click="submitForm"
                    >登錄</el-button
                >
            </el-form>
            <div class="footer">
                <p>还没有账户？<router-link to="/auth/register">去注册</router-link></p>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/admin'
const ruleFormRef = ref()
const formData = ref({
    username: '',
    password: ''
})
const rules = reactive({
    username: [{ required: true, message: '請輸入用戶名', trigger: 'blur' }],
    password: [{ required: true, message: '請輸入密碼', trigger: 'blur' }]
})

//登录
const router = useRouter()
const submitForm = async () => {
    if (!ruleFormRef.value) return
    await ruleFormRef.value.validate((valid, fields) => {
        if (valid) {
            console.log(formData, 'formData')
            login(formData.value).then((data) => {
                //判断token是否存在
                if (!data.token) {
                    return console.error('登录失败')
                }
                //登录成功 保存token和用户信息
                localStorage.setItem('token', data.token)
                localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
                //根据用户角色判断跳转的页面：管理员去后台，普通用户去首页
                if (data.userInfo.userType === 2) {
                    router.push({ path: '/back/dashboard' })
                } else {
                    router.push({ name: 'Home' })
                }
            })
        }
    })
}
</script>
<style scoped lang="scss">
.container {
    width: 384px;
    .title {
        .back-home {
            margin-bottom: 60px;
        }
        .title-text {
            text-align: center;
            h2 {
                font-size: 36px;
                margin-bottom: 10px;
            }
            p {
                font-size: 18px;
                color: #6b7289;
            }
        }
    }
    .form-container {
        margin-top: 30px;
        .btn {
            margin-top: 40px;
            width: 100%;
        }
    }
    .footer {
        padding: 30px;
        text-align: center;
    }
}
</style>
