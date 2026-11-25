import { ProductCardComponent } from './ProductCardComponent.js'

export class ProductGridComponent {
    /**
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;

        this.cards = page.getByTestId(/^product-[0-9A-Z]{26}$/);
        this.nomes = page.getByTestId('product-name');
        this.precos = page.getByTestId('product-price');

        this.semResultados = page.getByText('There are no products found.', { exact: true });
    }

    /**
     * O container da lista quando o data-test dele tem este estado:
     * search_started/search_coompleted, filter_started/filter_completed,
     * sorting_started/sorting_completed.
     * @param {String} nomeEstado ex. 'search_completed'  
     */
    estado(nomeEstado) {
        return this.page.getByTestId(nomeEstado);
    }

    /**
     * Card pelo nome EXATO do produto. Devolve um componente; não clica.
     * @param {string} nomeProduto
     */
    card(nomeProduto) {
        const raiz = this.cards.filter({
            has: this.page.getByRole('heading', { name: nomeProduto, exact: true })
        });
        return new ProductCardComponent(raiz);
    }

    /**@param {String} nomeProduto  */
    async abrirProduto(nomeProduto) {
        await this.card(nomeProduto).abrir();
    }

    /**@param {String} nomeProduto  */
    async alternarComparacao(nomeProduto) {
        await this.card(nomeProduto).alterarComparacao();
    }

    /**
     * Os nomes visíveis, na ordem da tela. Devolve dados; quem compara é o teste.
     * @returns {Promise<string[]>}
     */
    async lerNomes() {
        const textos = await this.nomes.allInnerTexts();
        return textos.map((texto) => texto.trim());
    }

    /**
     * Os preços visíveis.
     * @returns {Promise<string[]>}
     */
    async lerPrecos() {
        const textos = await this.precos.allInnerTexts();
        return textos.map((texto) => Number(texto.replace('$', '')));
    }
}