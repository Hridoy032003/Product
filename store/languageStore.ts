import { atom } from 'recoil';

export type Language = 'en' | 'es';

export const languageState = atom<Language>({
  key: 'languageState',
  default: 'en',
  effects: [
    ({ setSelf, onSet }) => {
      // Load from localStorage on init
      if (typeof window !== 'undefined') {
        const savedLanguage = localStorage.getItem('language') as Language;
        if (savedLanguage) {
          setSelf(savedLanguage);
        }
      }

      // Save to localStorage whenever it changes
      onSet((newLanguage) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('language', newLanguage);
        }
      });
    },
  ],
});
