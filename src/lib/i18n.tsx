'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const dictionaries={en:require('../i18n/en.json'),pt:require('../i18n/pt.json'),es:require('../i18n/es.json')};
type Lang='en'|'pt'|'es';
const I18nCtx=createContext<{lang:Lang,setLang:(l:Lang)=>void,t:(k:string)=>string}|null>(null);
export function I18nProvider({children}:{children:React.ReactNode}){
  const [lang,setLang]=useState<Lang>('pt');
  useEffect(()=>{const stored=localStorage.getItem('lang');if(stored==='en'||stored==='pt'||stored==='es')setLang(stored);},[]);
  useEffect(()=>{localStorage.setItem('lang',lang);},[lang]);
  const t=(k:string)=>dictionaries[lang][k]||k;
  return <I18nCtx.Provider value={{lang,setLang,t}}>{children}</I18nCtx.Provider>;
}
export function useI18n(){const c=useContext(I18nCtx);if(!c)throw new Error('useI18n must be used within I18nProvider');return c;}
