// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: 'el',         // Προεπιλεγμένη γλώσσα: Ελληνικά
    locales: ['el', 'en'],       // Υποστηριζόμενες γλώσσες
    routing: {
      prefixDefaultLocale: false // Τα Ελληνικά στο '/', τα Αγγλικά στο '/en/'
    }
  },
  vite: {
    plugins: [tailwindcss()],
  },
});