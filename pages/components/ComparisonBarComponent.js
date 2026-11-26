// pages/components/ComparisonBarComponent.js

/**
 * Barra que aparece quando há produtos marcados para comparar:
 * "2 product(s) selected", Clear All e Compare Now.
 */
export class ComparisonBarComponent {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // A barra é um <div> sem papel nem nome: data-test.
    this.raiz = page.getByTestId('comparison-bar');
    // \( e \) são parênteses de verdade dentro da regex.
    this.contador = this.raiz.getByText(/product\(s\) selected/);
    this.botaoLimpar = this.raiz.getByRole('button', { name: 'Clear All' });
    this.linkComparar = this.raiz.getByRole('link', { name: 'Compare Now' });
  }

  async compararAgora() {
    await this.linkComparar.click();
  }

  async limpar() {
    await this.botaoLimpar.click();
  }
}