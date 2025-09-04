import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import * as path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),

    {
      name: "wip",
      transform(_, id) {
        console.log('Transforming', id);

        if (id.endsWith('style.css')) {
          this.addWatchFile(path.resolve(__dirname, 'src/app.vue'))
          this.addWatchFile(path.resolve(__dirname, 'src/works-1.vue'))
          this.addWatchFile(path.resolve(__dirname, '../dir-1/works-2.vue'))
          this.addWatchFile(path.resolve(__dirname, '../dir-1/broken-1.vue'))
          this.addWatchFile(path.resolve(__dirname, '../dir-1/broken-2.vue'))

          return { code: `body { background: rgb(234 234 234) }` }
        }
      },
    },
  ],
})
