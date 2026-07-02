// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://reqres.in',
    extraHTTPHeaders: {
      'x-api-key':"free_user_3EqcxEdNY8MwNXmVEy2TthPRk27",
      'Content-Type': 'application/json',
    },
  },
  reporter: [['html', { open: 'never' }], ['list']],
});