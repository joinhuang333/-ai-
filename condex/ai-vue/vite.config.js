import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // 后端地址统一从 .env 文件读取，没配就用默认值
  const apiTarget = env.VITE_API_TARGET || 'http://159.75.169.224:1235'

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      host: true,   // 监听所有地址(0.0.0.0)，IPv4/IPv6 都能访问，避免 localhost 解析到 IPv4 时白屏
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true
        },
        //封面等静态文件路径，预览时代理到后端
        '/files': {
          target: apiTarget,
          changeOrigin: true
        }
      }
    }
  }
})
