import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/styles/main.css'
import { createYmaps } from 'vue-yandex-maps'

import App from './App.vue'
import router from './router'

const app = createApp(App)

// После деплоя старые чанки удаляются с сервера, и вкладка, открытая до деплоя,
// не может загрузить страницу. Перезагружаем её один раз на нужный адрес.
const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS/i
const CHUNK_RELOAD_KEY = 'chunk-reload-at'

router.onError((error, to) => {
  if (!CHUNK_ERROR_RE.test(String(error?.message))) return

  try {
    // Защита от бесконечной перезагрузки, если чанк не грузится и после обновления
    const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY))
    if (Date.now() - lastReload < 10_000) return
    sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()))
  } catch {
    return
  }

  window.location.assign(to.fullPath)
})

app.use(createPinia())
app.use(router)

app.use(
  createYmaps({
    apikey: '28950681-8056-469c-b028-6245654e3caa',
  }),
)
app.mount('#app')
