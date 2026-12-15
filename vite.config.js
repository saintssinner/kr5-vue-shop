import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// На GitHub Pages проект опубликован как project site по адресу
// https://saintssinner.github.io/kr5-vue-shop/ — поэтому production-сборка
// собирается с base = '/kr5-vue-shop/'. В dev-режиме приложение доступно от корня '/'.
const GITHUB_PAGES_BASE = '/kr5-vue-shop/'

// GitHub Pages не умеет отдавать index.html для произвольных SPA-маршрутов
// (/kr5-vue-shop/catalog/1 и т.п.). Копия index.html в 404.html решает эту проблему:
// Pages отдаёт 404.html, а Vue Router уже разбирает путь на клиенте.
function spaFallback404() {
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const indexFile = resolve(distDir, 'index.html')
      const fallbackFile = resolve(distDir, '404.html')
      if (existsSync(indexFile)) {
        copyFileSync(indexFile, fallbackFile)
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? GITHUB_PAGES_BASE : '/',
  plugins: [vue(), spaFallback404()],
  server: {
    // Доступ к dev-серверу с любого адреса (удобно при запуске в контейнере / облачном рабочем окружении)
    host: '0.0.0.0',
    allowedHosts: true
  }
}))
