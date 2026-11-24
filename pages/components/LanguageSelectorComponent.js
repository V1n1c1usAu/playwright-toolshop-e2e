 export class LanguageSelectorComponent {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;
        this.botao = page.getByRole('button', { name: 'Select Language ' });
        this.menu = page.getByRole('menu', { name: 'Select Language' });
 }
 /**  
  * @param {string} codigo 'de' | 'el' | 'en' | 'es' | 'fr' | 'nl' | 'tr'
  */
 opcao(codigo) {
    const nome = codigo.toUpperCase();
        return this.menu.getByRole('menuitem', { name: nome, exact: true });
    }

    async abrirMenu() {
        await this.botao.click();
    }

    /**
     * @param {string} codigo ex. 'de'
     */
    async escolher(codigo){
        await this.abrirMenu();
        await this.opcao(codigo).click();
    }
}