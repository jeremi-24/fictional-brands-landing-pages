import { createContext, useContext } from 'react';
import { site, type Lang } from './site';

export const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'fr', setLang: () => {} });
export const useLang = () => useContext(LangContext);
/** the words of the page in the chosen language */
export const useSite = () => site[useLang().lang];
