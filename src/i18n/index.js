// src/i18n/index.js
import { es } from './locales/es.js';
import { en } from './locales/en.js';
import { fr } from './locales/fr.js';

// We will import the content files in main.js to avoid circular dependencies 
// or complex loading here. This file will just provide the logic.

const locales = { es, en, fr };
let currentLang = localStorage.getItem('app-lang') || 'es';

export function getLanguage() {
  return currentLang;
}

export function setLanguage(lang) {
  if (locales[lang]) {
    currentLang = lang;
    localStorage.setItem('app-lang', lang);
    return true;
  }
  return false;
}

export function t(key) {
  const keys = key.split('.');
  let value = locales[currentLang];
  
  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      console.warn(`Translation key not found: ${key} for language: ${currentLang}`);
      return key;
    }
  }
  return value;
}

export function getArticles(contents) {
    // contents should be an object like { es: content_es, en: content_en, fr: content_fr }
    const lang = getLanguage();
    return (contents[lang] || contents['es']).articles;
}
