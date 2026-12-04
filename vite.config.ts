import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' 로 두면 GitHub Pages 하위 경로와 Cloudflare Pages 모두에서 경로가 깨지지 않습니다.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2019', // 구형 인앱 브라우저 호환
  },
})
