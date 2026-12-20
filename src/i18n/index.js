import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import ka from "./ka.json"
import en from './en.json'

i18next.on('languageChanged', (lng) =>{
    document.documentElement.lang = lng
})

i18next.use(I18nextBrowserLanguageDetector)
.use(initReactI18next)
.init({
    resources:{
        ka:{translation:ka},
        en:{translation:en}
    },
    supportedLngs:['ka','en'],
    fallbackLng:'ka',
    detection:{
        order:['localStorage'],
        caches:['localStorage']
    }, interpolation:{escapeValue:false}
})

export default i18next