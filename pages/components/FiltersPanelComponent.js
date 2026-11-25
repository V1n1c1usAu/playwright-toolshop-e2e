// pages/components/FiltersPanelComponent.js

/**
 * Painel da esquerda da Home e da Categoria: ordenação, faixa de preço,
 * busca e filtros por categoria, marca e produtos ecológicos.
 * A busca e a faixa de preço só existem na Home.
 */
export class FiltersPanelComponent {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Exceção à prioridade: existem DOIS data-test="filters" (o botão do
        // celular, escondido no computador, e o painel). O getByTestId acharia
        // os dois; o id "filters" é só do painel.
        this.raiz = page.locator('#filters');

        // Na Home o nome é "sort"; na Categoria, "Sort products".
        // A regex com /i (maiúsculas ou minúsculas) cobre os dois.
        this.ordenacao = this.raiz.getByRole('combobox', { name: /sort/i });

        // O <label> "Search" existe; só fica visualmente oculto.
        this.campoBusca = this.raiz.getByRole('textbox', { name: 'Search' });
        this.botaoBuscar = this.raiz.getByRole('button', { name: 'Search', exact: true });
        this.botaoLimparBusca = this.raiz.getByRole('button', { name: 'X', exact: true });

        // As duas alças da faixa de preço. "ngx-slider" sem exact também
        // acharia a "ngx-slider-max".
        this.precoMinimo = this.raiz.getByRole('slider', {
            name: 'ngx-slider',
            exact: true,
        });
        this.precoMaximo = this.raiz.getByRole('slider', { name: 'ngx-slider-max' });

        this.filtroEco = this.raiz.getByLabel('Show only eco-friendly products');
    }

    /**
     * Caixa de uma categoria, ex.: 'Hand Tools' ou 'Hammer'.
     * Procura só no grupo "Categories". As subcategorias ficam em grupos de
     * mesmo nome DENTRO dele; o first() pega o grupo de fora, que contém todos.
     * @param {string} nome
     */
    checkboxCategoria(nome) {
        const grupo = this.raiz.getByRole('group', { name: 'Categories' }).first();
        return grupo.getByLabel(nome, { exact: true });
    }

    /**
     * Caixa de uma marca, ex.: 'ForgeFlex Tools'.
     * Procura só no grupo "Brands": uma marca com nome de categoria não confunde.
     * @param {string} nome
     */
    checkboxMarca(nome) {
        const grupo = this.raiz.getByRole('group', { name: 'Brands' });
        return grupo.getByLabel(nome, { exact: true });
    }

    /** @param {string} opcao o texto da opção, ex.: 'Price (Low - High)' */
    async ordenarPor(opcao) {
        await this.ordenacao.selectOption({ label: opcao });
    }

    /** @param {string} termo */
    async buscar(termo) {
        await this.campoBusca.fill(termo);
        await this.botaoBuscar.click();
    }

    async limparBusca() {
        await this.botaoLimparBusca.click();
    }

    /** @param {string} nome */
    async filtrarPorCategoria(nome) {
        await this.checkboxCategoria(nome).check();
    }

    /** @param {string} nome */
    async filtrarPorMarca(nome) {
        await this.checkboxMarca(nome).check();
    }

    async mostrarSomenteEco() {
        await this.filtroEco.check();
    }

    /**
     * Baixa o preço máximo como quem segura a seta para a esquerda: cada
     * repetição tira 1. O site busca os produtos quando a tecla é solta, então
     * ela é solta uma vez só, no fim. Este filtro não muda o data-test de estado.
     * @param {number} passos
     */
    async reduzirPrecoMaximo(passos) {
        await this.precoMaximo.focus();
        for (let i = 0; i < passos; i++) {
            await this.page.keyboard.down('ArrowLeft');
        }
        await this.page.keyboard.up('ArrowLeft');
    }
}