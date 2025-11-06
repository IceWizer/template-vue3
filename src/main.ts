import { createPinia } from 'pinia';
import { createApp } from 'vue';

import VueTablerIcons from "vue-tabler-icons";
import App from './App.vue';
import router from './router';

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueTablerIcons)

app.mount('#app')
