
import {test as base, expect} from '@playwright/test';
import { HomePage } from '../pages/catalog/HomePage.js';

/**
 * O "test" do projeto: o test do Playwright mais as páginas do POM.
 * Os arquivos de teste importam test e expect DESTE arquivo.
 */
export const test = base.extend({
 // Cada Page Object ganha uma entrada aqui, no passo em que for criado.
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export {expect};