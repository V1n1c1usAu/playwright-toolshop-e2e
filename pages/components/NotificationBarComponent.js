export class NotificationBarComponent {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;

        this.linkDocumentacao = page.getByRole('link', { name: 'Documentation' });
        this.botaoTestingGuide = page.getByRole("button", { name: 'Testing Guide' });
        this.botaoFecharGuia = page.getByRole('button', { name: /Close Split Screen/ });
        this.botaoBugHunting = page.getByRole('button', { name: /Bug Hunting/ });
    }

    async abrirTestingGuide() {
        await this.botaoTestingGuide.click();
    }

    async fecharTestingGuide() {
        await this.botaoFecharGuia.click();
    }

    /**
     * @returns {Promise<import('@playwright/test').Page>}
     */
    async abrirBugHunting() {
        const promessaDaAba = this.page.waitForEvent('popup');
        await this.botaoBugHunting.click();
        return promessaDaAba;
    }

    /**
     * Abre a documentação, que abre numa aba nova.
     * @returns {Promise<import('@playwright/test').Page>} a aba nova
     */
    async abrirDocumentacao() {
        const promessaDaAba = this.page.waitForEvent('popup');
        await this.linkDocumentacao.click();
        return promessaDaAba;
    }
}