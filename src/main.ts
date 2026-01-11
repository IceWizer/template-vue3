import { createPinia } from 'pinia';
import { createApp } from 'vue';

import VueTablerIcons from "vue-tabler-icons";
import App from './App.vue';
import i18n from './plugins/i18n';
import router from './router';

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueTablerIcons)
app.use(i18n)

app.mount('#app')
