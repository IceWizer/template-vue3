import { createI18n } from 'vue-i18n';

import frPages from './locales/fr-FR/pages.json';

const i18n = createI18n({
    locale: 'fr-FR',
    messages: {
        'fr-FR': {
            pages: frPages
        }
    }
})

export default i18n;