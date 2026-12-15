import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    // Доступ к dev-серверу с любого адреса (удобно при запуске в контейнере / облачном рабочем окружении)
    host: '0.0.0.0',
    allowedHosts: true
  }
})
