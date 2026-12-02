import {LanguageSelectorComponent} from "./LanguageSelectorComponent.js";

export class HeaderComponent {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;

        this.menu = page.getByRole('menubar', { name: 'Main Menu' });
        
        this.logo = page.getByRole('link', { name: 'Practice Software Testing - Toolshop' });

        this.linkHome = this.menu.getByRole('link', { name: 'Home', exact: true });
        this.botaoCategoria = this.menu.getByRole('button', { name: 'Categories' });
        this.linkContato = this.menu.getByRole('link', { name: 'Contact'});
        this.linkEntrar = this.menu.getByRole('link', { name: 'Sign In' });

        this.linkCarrinho = page.getByRole('link', { name: 'cart' });
        this.quantidadeItensCarrinho = this.menu.getByTestId('cart-quantity');

        this.idioma = new LanguageSelectorComponent(page);
    }

    /**
     * 
     * @param {String}
     */
    linkCategoria(nome) {
        return this.menu.getByRole('link', { name: nome, exact: true });
    }

    async irParaCategoria(nome) {
        await this.botaoCategoria.click();
        await this.linkCategoria(nome).click();
    }

    async irParaHome() {
        await this.linkHome.click();
    }

    async irParaContato() {
        await this.linkContato.click();
    }

    async irParaEntrar() {
        await this.linkEntrar.click();
    }
    
    async abrirCarrinho() {
        await this.linkCarrinho.click();
    }

}