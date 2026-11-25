/**
 * UM card de produto da grade (Home e Categoria).
 * Recebe a raiz do card (um locator), e não a page: cada objeto desta
 * classe representa um card específico.
 */

export class ProductCardComponent {
    /**
     * @param {import('@playwright/test').Locator} raiz o card inteiro
     */
    constructor(raiz) {
        this.raiz = raiz;

        this.nome = raiz.getByRole('heading');
        this.foraDeEstoque = raiz.getByText('Out of stock', { exact: true });
        this.preco = raiz.getByTestId('product-price');
        this.seloCo2 = raiz.getByTestId('co2-rating-badge');
        this.seloEco = raiz.getByTestId('eco-badge');
        this.botaoComparar = raiz.getByRole('button', {name: 'Compare'});
    }

    async abrir(){
        await this.nome.click();
    }

    async alterarComparacao() {
        await this.botaoComparar.click();
    }
}