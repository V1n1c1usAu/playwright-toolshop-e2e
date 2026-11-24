export class FooterComponent {
    /**
     * 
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

    async irParaLinkLearnTestAutomation() {
        await this.linkLearnTestAutomation.click();
    }

    async irParaLinkApiSpector() {
        await this.linkApiSpector.click();
    }
    
    async irParaLinkGitHub() {
        await this.LinkGitHub.click();
    }

    async irParaLinkPrivacyPolicy() {
        await this.LinkPrivacyPolicy.click();
    }

    async irParaLinkBarnImagens() {
        await this.LinkBarnImagens.click();
    }

    async irParaLinkUnsplash() {
        await this.LinkUnsplash.click();
    }

    async obterVersao() {
        return await this.versao.textContent();
    }
}