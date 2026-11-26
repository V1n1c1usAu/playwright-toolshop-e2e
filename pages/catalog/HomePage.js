// pages/catalog/HomePage.js
import { BasePage } from '../BasePage.js';
import { FiltersPanelComponent } from '../components/FiltersPanelComponent.js';
import { ProductGridComponent } from '../components/ProductGridComponent.js';
import { PaginationComponent } from '../components/PaginationComponent.js';
import { ComparisonBarComponent } from '../components/ComparisonBarComponent.js';

/** Home (/): lista de produtos com filtros, busca, paginação e comparação. */
export class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page); // a BasePage cria page, header, footer, toast...

    // O <h1> existe, mas fica visualmente oculto (classe visually-hidden).
    this.titulo = page.getByRole('heading', {
      level: 1,
      name: 'Practice Software Testing - Toolshop',
    });
    this.banner = page.getByRole('img', { name: 'Banner' });
    // Faixa "Enjoyed testing this app?...": um <div> sem papel.
    this.promocaoCursos = page.getByTestId('course-promo');

    this.filtros = new FiltersPanelComponent(page);
    this.grade = new ProductGridComponent(page);
    this.paginacao = new PaginationComponent(page);
    this.barraComparacao = new ComparisonBarComponent(page);

    // Depois de uma busca: "Searched for: hammer" (um <h3>) e
    // "6 products found for 'hammer'". O termo fica num <span> próprio.
    this.legendaBusca = page.getByRole('heading', { name: /^Searched for:/ });
    this.termoBuscado = page.getByTestId('search-term');
    // "product" ou "products": o s é opcional (s?).
    this.contagemResultados = page.getByText(/products? found for/);
  }

  get caminho() {
    return '/';
  }

  // Atalhos de negócio: o teste fala com a página, e a página repassa
  // para o componente certo.

  /** @param {string} termo */
  async buscarProduto(termo) {
    await this.filtros.buscar(termo);
  }

  async limparBusca() {
    await this.filtros.limparBusca();
  }

  /** @param {string} opcao ex.: 'Price (Low - High)' */
  async ordenarPor(opcao) {
    await this.filtros.ordenarPor(opcao);
  }

  /** @param {string} nomeProduto */
  async abrirProduto(nomeProduto) {
    await this.grade.abrirProduto(nomeProduto);
  }

  /** @param {string} nomeProduto */
  async alternarComparacao(nomeProduto) {
    await this.grade.alternarComparacao(nomeProduto);
  }
}