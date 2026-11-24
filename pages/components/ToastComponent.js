export class ToastComponent {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;
        this.container = page.locator('#toast-container');
        this.mensagens = this.container.getByRole('alert');
    }

    /** 
     * @param {string | RegExp} texto
     */
    mensagem(texto) {
        return this.mensagens.filter({ hasText: texto });
    }
}