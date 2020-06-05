import i18n from 'i18n-js';
import en from './en';
import sp from './sp';

i18n.defaultLocale = 'sp'
i18n.locale = 'sp'
i18n.fallbacks = true

export const loadLocale = async () => {
    switch (i18n.locale) {
    case 'en':
        i18n.translations = { en }
        break
    default:
    case 'sp':
        i18n.translations = { sp }
        break
    }
} 

export const changeLocaleLanguage= async(newLanguage) => {
    i18n.locale = newLanguage
    await loadLocale()
}

export const getLocaleLanguage=() => {
    return i18n.locale;
}

export default i18n
