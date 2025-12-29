import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import { fileURLToPath, URL } from 'node:url'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        AutoImport({
            // 需要去解析的文件
            include: [
                /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
                /\.vue$/,
                /\.vue\?vue/, // .vue
                /\.md$/ // .md
            ],
            // imports 指定自动引入的包位置（名）
            imports: ['vue', 'pinia', 'vue-router'],
            eslintrc: {
                enabled: false,  // 1、改为true用于生成eslint配置。2、生成后改回false，避免重复生成消耗
                filepath: './.eslintrc-auto-import.json',
                globalsPropValue: true
            },
        }),
        Components({
            // imports 指定组件所在目录，默认为 src/components
            dirs: ['src/components/', 'src/views/'],
            // 需要去解析的文件
            include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
        })],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        port: 5173,
        strictPort: true,
        hmr: {
            protocol: 'ws',       // websocket
            host: 'localhost',    // 绑定到本机
        }
    }
})
