import { test, expect } from '../../fixtures/pages.fixture.js';
import { BasePage } from '../../pages/BasePage.js';

test.describe('Parte 1 - Fundação', () => {
    test('o site abre pelo baseURL', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveTitle(/Practice Software Testing/);
    });
});


test.describe('Parte 2 - Base comum', async () => {
    test('BasePage componentes globais', async ({ page }) => {
        const base = new BasePage(page);
        await base.abrir();

        await expect(base.notification.linkDocumentacao).toBeVisible();
        await expect(base.notification.botaoTestingGuide).toBeVisible();
        await expect(base.header.menu).toBeVisible();
        await expect(base.header.linkEntrar).toBeVisible();

        await base.header.idioma.abrirMenu();
        await expect(base.header.idioma.opcao('de')).toBeVisible();

        await expect(base.footer.linkPrivacyPolicy).toBeVisible();
        await expect(base.footer.versao).toBeVisible();

        await base.chatWidget.abrirChat();
        await expect(base.chatWidget.janelaChat).toBeVisible();
        await expect(base.chatWidget.botaoFecharChat).toBeVisible();
        await base.chatWidget.fecharChat();
        await expect(base.chatWidget.janelaChat).toBeHidden();

        await base.liveActivity.abrir();
        await expect(base.liveActivity.janelaLiveActivity).toBeVisible();
        await base.liveActivity.fechar();
        await expect(base.liveActivity.janelaLiveActivity).toBeHidden();
    });
});

test.describe('Parte 3 - HomePage', () => {
    test('estrutura da Home', async ({ homePage }) => {
        await homePage.abrir();

        await expect(homePage.banner).toBeVisible();
        await expect(homePage.filtros.campoBusca).toBeVisible();
        await expect(homePage.filtros.checkboxCategoria('Hand Tools')).toBeVisible();
        await expect(homePage.grade.cards.first()).toBeVisible();
        await expect(homePage.grade.card('Combination Pliers').preco).toBeVisible();
        await expect(homePage.paginacao.botaoPagina(2)).toBeVisible();
    });

    test('busca pela Home', async ({ homePage }) => {
        await homePage.abrir();
        await homePage.buscarProduto('hammer');

        // A lista avisa no data-test que a busca terminou.
        await expect(homePage.grade.estado('search_completed')).toBeVisible();
        await expect(homePage.termoBuscado).toHaveText('hammer');
        await expect(homePage.contagemResultados).toContainText('hammer');
    });

    test('marcar produtos para comparar', async ({ homePage }) => {
        await homePage.abrir();
        await homePage.alternarComparacao('Combination Pliers');
        await homePage.alternarComparacao('Pliers');

        await expect(homePage.barraComparacao.contador).toContainText('2 product(s)');
    });
});