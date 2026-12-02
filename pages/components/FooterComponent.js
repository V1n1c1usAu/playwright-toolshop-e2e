// pages/components/FooterComponent.js

/**
 * Rodapé: links "Learn & Explore", Privacy Policy, créditos do banner e versão.
 * Os links externos abrem numa aba nova: o método espera a aba e a devolve.
 * O Privacy Policy é uma rota do próprio site e abre na mesma aba.
 */
export class FooterComponent {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        this.raiz = page.getByRole('contentinfo');

        this.linkLearnTestAutomation = this.raiz.getByRole('link', { name: /Learn Test Automation/ });
        this.linkApiSpector = this.raiz.getByTestId('footer-learn-spector');
        this.linkGitHub = this.raiz.getByTestId('footer-learn-github');

        this.linkPrivacyPolicy = this.raiz.getByRole('link', { name: /Privacy Policy/ });
        this.linkBarnImagens = this.raiz.getByRole('link', { name: /Barn Images/ });
        this.linkUnsplash = this.raiz.getByRole('link', { name: /Unsplash/ });

        this.versao = this.raiz.getByText(/v\d+\.\d+ \| Built/);
    }

    /**
     * Clica num link que abre aba nova e devolve essa aba.
     * A espera começa ANTES do clique, senão o evento pode passar sem ser visto.
     * @param {import('@playwright/test').Locator} link
     * @returns {Promise<import('@playwright/test').Page>} a aba nova
     */
    async abrirEmNovaAba(link) {
        const promessaDaAba = this.page.waitForEvent('popup');
        await link.click();
        return promessaDaAba;
    }

    /** @returns {Promise<import('@playwright/test').Page>} a aba nova */
    async irParaLinkLearnTestAutomation() {
        return this.abrirEmNovaAba(this.linkLearnTestAutomation);
    }

    /** @returns {Promise<import('@playwright/test').Page>} a aba nova */
    async irParaLinkApiSpector() {
        return this.abrirEmNovaAba(this.linkApiSpector);
    }

    /** @returns {Promise<import('@playwright/test').Page>} a aba nova */
    async irParaLinkGitHub() {
        return this.abrirEmNovaAba(this.linkGitHub);
    }

    /** Abre na mesma aba: rota do próprio site (/privacy). */
    async irParaLinkPrivacyPolicy() {
        await this.linkPrivacyPolicy.click();
    }

    /** @returns {Promise<import('@playwright/test').Page>} a aba nova */
    async irParaLinkBarnImagens() {
        return this.abrirEmNovaAba(this.linkBarnImagens);
    }

    /** @returns {Promise<import('@playwright/test').Page>} a aba nova */
    async irParaLinkUnsplash() {
        return this.abrirEmNovaAba(this.linkUnsplash);
    }

    /** @returns {Promise<string | null>} ex.: "v2.5 | Built 2026-10-11 | Angular 20.0.5" */
    async obterVersao() {
        return this.versao.textContent();
    }
}