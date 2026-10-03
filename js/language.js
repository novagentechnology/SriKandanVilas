/**
 * KANDAN VILLAS - MULTILINGUAL ENGINE
 * Real-time trilingual state management (EN, TA, SI) using Vanilla JS
 */

import { UI_TRANSLATIONS } from './data.js';

let currentLanguage = localStorage.getItem('kandan_lang') || 'en';

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(lang) {
  if (!UI_TRANSLATIONS[lang]) lang = 'en';
  currentLanguage = lang;
  localStorage.setItem('kandan_lang', lang);
  document.documentElement.lang = lang;

  // Apply translations to all DOM elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (UI_TRANSLATIONS[lang] && UI_TRANSLATIONS[lang][key]) {
      el.textContent = UI_TRANSLATIONS[lang][key];
    }
  });

  // Apply placeholder translations
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (UI_TRANSLATIONS[lang] && UI_TRANSLATIONS[lang][key]) {
      el.placeholder = UI_TRANSLATIONS[lang][key];
    }
  });

  // Update active states on language switcher buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === lang) {
      btn.classList.add('text-brass-400', 'font-semibold', 'border-brass-400');
      btn.classList.remove('text-neutral-400', 'border-transparent');
    } else {
      btn.classList.remove('text-brass-400', 'font-semibold', 'border-brass-400');
      btn.classList.add('text-neutral-400', 'border-transparent');
    }
  });

  // Dispatch custom event for dynamic components (foodStory, menu, etc.)
  window.dispatchEvent(new CustomEvent('kandan:languageChanged', { detail: { lang } }));
}

export function initLanguageSwitcher() {
  // Bind click handlers to all language switch buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang');
      if (lang) {
        setLanguage(lang);
      }
    });
  });

  // Initial translation apply
  setLanguage(currentLanguage);
}
