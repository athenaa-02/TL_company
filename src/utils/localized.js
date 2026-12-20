import { useTranslation } from "react-i18next";

export function useLocalised(){
    const {i18n} = useTranslation()

    return function getText(item, field){
        if(i18n.resolvedLanguage ===  "en"){
            return item[`${field_en}`] || item[field]
        } 
        return item[field]
    }
}