export class ChatWidgetComponent {

    /**
     * @param {import('playwright').Page} page
     */
    constructor(page) {
        this.page = page;
        this.janelaChat = page.getByTestId('chat-window');

        this.botaoAbrirChat = page.getByRole('button', { name: 'Open chat' });
        this.botaoFecharChat = this.janelaChat.getByRole('button', { name: 'Close chat' });

        this.campoMensagem = this.janelaChat.getByRole('textbox', { name: 'Message' });
        this.botaoEnviarMensagem = this.janelaChat.getByRole('button', { name: 'Send message' });

        this.produtosEncontrados = this.janelaChat.getByTestId('chat-product');
    }

    async abrirChat() {
        await this.botaoAbrirChat.click();
    }
    async fecharChat() {
        await this.botaoFecharChat.click();
    }

    /**
     * Botão de ação do chat ("Find a product", "Send message", etc.)
     * A conversa guarda as mensagens antigas com os botões delas. 
     * Depois de "Back to Menu" o mesmo botão aparece de novo, e o último é o da mensagem atual.
     * Por isso, usamos .last() para pegar o último botão da conversa.
     * @param {string} nomeBotao - Nome do botão a ser clicado
     */
    async acao(nomeBotao) {
        return this.janelaChat.getByRole('button', { name: nomeBotao, exact: true }).last();
    }

    /**@param {string} nomeBotao - Nome do botão a ser clicado */
    async escolherAcao(nomeBotao) {
        await this.acao(nomeBotao).click();
    }

    /**@param {string} mensagem - Mensagem a ser enviada */
    async enviarMensagem(mensagem) {
        await this.campoMensagem.fill(mensagem);
        await this.botaoEnviarMensagem.click();
    }

    /**@param {string} nomeProduto - Nome do produto a ser buscado */
    async buscarProduto(nomeProduto) {
        await this.escolherAcao('Find a product');
        await this.enviarMensagem(nomeProduto);
    }

    /**
     * Um texto exibido na conversa (o último, se ele se repetir)
     * @param { string | RegExp } texto 
     */
    textoNaConversa(texto) {
        return this.janelaChat.getByText(texto).last();
    }     

} 