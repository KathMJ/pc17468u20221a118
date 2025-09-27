import { createI18n } from 'vue-i18n'

const messages = {
    en: {
        brand: 'TVmaze',
        toolbar: {
            language: 'Language',
            en: 'EN',
            es: 'ES'
        },
        home: {
            title: 'TVmaze Show Catalogue',
            goToSite: 'Go To Show Site',
            share: 'Share Show'
        },
        footer: {
            line1: 'Copyright © 2025 TVmaze. All rights reserved.',
            line2prefix: 'Developed by',
            author: 'U20221A118, Katherine Maryory Mejia Aliaga'
        },
        card: {
            name: 'Name',
            language: 'Language',
            genres: 'Genres',
            rating: 'Rating',
            premiered: 'Premiered',
            status: 'Status',
            summary: 'Summary'
        }
    },
    es: {
        brand: 'TVmaze',
        toolbar: {
            language: 'Idioma',
            en: 'EN',
            es: 'ES'
        },
        home: {
            title: 'Catálogo de Shows de TVmaze',
            goToSite: 'Ir al sitio oficial',
            share: 'Compartir show'
        },
        footer: {
            line1: 'Copyright © 2025 TVmaze. Todos los derechos reservados.',
            line2prefix: 'Desarrollado por',
            author: 'U20221A118, Katherine Maryory Mejia Aliaga'
        },
        card: {
            name: 'Nombre',
            language: 'Idioma',
            genres: 'Géneros',
            rating: 'Puntuación',
            premiered: 'Estreno',
            status: 'Estado',
            summary: 'Resumen'
        }
    }
}

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages
})

export default i18n

