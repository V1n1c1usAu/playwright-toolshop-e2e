/**
 * Janle "Live Activity" Component: Vendas acontecendo em tempo real.
 */
export class LiveActivityComponent {

    /**
     * @param {import('playwright').Page} page
     */
    constructor(page) {
        this.page = page;
        this.botaoAlternar = page.getByRole('button', { name: /live shop activity/ });

        this.janelaLiveActivity = page.getByTestId('live-activity-window');

        this.botaoFechar = this.janelaLiveActivity.getByRole('button', { name: 'Close' });
        this.botaoClear = this.janelaLiveActivity.getByRole('button', { name: 'Clear' });

        this.contadorVendas = this.janelaLiveActivity.getByTestId('live-activity-count');
        this.contadorReceita = this.janelaLiveActivity.getByTestId('live-activity-revenue');
        this.itemVendido = this.janelaLiveActivity.getByTestId('live-activity-item');

        this.mensagensSemVendas = this.janelaLiveActivity.getByTestId('live-activity-empty');
    }

    async abrir() {
        await this.botaoAlternar.click();
    }
    async fechar() {
        await this.botaoFechar.click();
    }
    async limpar() {
        await this.botaoClear.click();
    }
}