// pages/components/PaginationComponent.js

/** Paginação das listas: « 1 2 3 … ». */
export class PaginationComponent {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Os botões mostram só símbolos ou números; o aria-label dá o nome:
    // "Previous", "Next", "Page-1", "Page-2"...
    this.anterior = page.getByRole('button', { name: 'Previous' });
    this.proxima = page.getByRole('button', { name: 'Next' });
    this.botoesDePagina = page.getByRole('button', { name: /^Page-\d+$/ });

    // Exceção à prioridade: a página atual só se distingue pela classe
    // "active" no <li>. Não há aria-current nem data-test para isso.
    this.paginaAtual = page.locator('.pagination .page-item.active');
  }

  /**
   * Botão de uma página. exact evita que "Page-1" case com "Page-10".
   * @param {number} numero
   */
  botaoPagina(numero) {
    return this.page.getByRole('button', { name: `Page-${numero}`, exact: true });
  }

  /** @param {number} numero */
  async irParaPagina(numero) {
    await this.botaoPagina(numero).click();
  }

  async irParaProxima() {
    await this.proxima.click();
  }

  async irParaAnterior() {
    await this.anterior.click();
  }
}