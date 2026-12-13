import axios from 'axios'
import { ElMessage } from 'element-plus'
//创建axios实例
const service = axios.create({
    baseURL: '/api', //请求的前缀
    timeout: 5000 //请求超时时间
})

//请求拦截器
service.interceptors.request.use(
    (config) => {
        //在发送请求之前配置
        const token = localStorage.getItem('token')
        if (token) {
            config.headers['token'] = token
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

//响应拦截器
service.interceptors.response.use(
    (response) => {
        //对响应数据做点什么
        const { data, config } = response
        //处理业务的状态码
        if (data.code === '200') {
            return data.data
        } else {
            if (data.code === '-1') {
                if (!config.url?.includes('/login')) {
                    ElMessage.error(data.msg || '登录过期，请重新登录')

                    //清除登录信息
                    localStorage.removeItem('token')
                    localStorage.removeItem('userInfo')
                    window.location.href = '/auth/login'
                } else {
                    return Promise.reject('网络请求失败....')
                }
            }
            //其他业务错误码（如 "500" 系统错误）：静默走失败路径（不弹提示），
            //由页面里各自的 .catch 决定怎么处理
            return Promise.reject(data.msg || '请求失败')
        }
    },
    (error) => {
        //401/403：token 过期或无效，清除登录信息并跳回登录页
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            ElMessage.error('登录已过期，请重新登录')
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
            window.location.href = '/auth/login'
        }
        //对响应错误做点什么
        return Promise.reject(error)
    }
)

export default service
