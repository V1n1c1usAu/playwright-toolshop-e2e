# BUG-001 – [Chat] Produto "Out of stock" pode ser adicionado ao carrinho

**STATUS:** Pendente de correção

**Registrado em:** 30/11/2026 · **Última verificação:** 30/11/2026

**Severidade:** Alta · **Prioridade:** Alta

**Componente:** Chat – "Order a product" / Carrinho

**Casos de teste:** nenhum ainda

**Ambiente:** https://practicesoftwaretesting.com · versão no título da aba: v5.0 · Chrome Versão 158.0.8127.107 (Versão oficial) 64 bits · Windows 10

## Pré-condição

Usuário convidado (deslogado), na Home, carrinho vazio.

## Passos para reproduzir

1. Na Home, conferir que o cartão "Long Nose Pliers" mostra "Out of stock".
2. Clicar no botão flutuante "Open chat".
3. Clicar em "Order a product".
4. Digitar "Long Nose Pliers" e enviar.
5. Escolher "Long Nose Pliers" na lista.
6. Em "How many would you like to order?", escolher 1.
7. No "Order Summary:", clicar em "Yes, add to cart".
8. Observar a resposta do chat e o contador do carrinho no cabeçalho.

## Resultado obtido

O chat responde "Added to your cart!" e o produto entra no carrinho, mesmo marcado como "Out of stock".

## Resultado esperado

Produto sem estoque não pode ser adicionado por nenhum caminho: o chat avisa que o produto está indisponível (ou nem o oferece na lista) e o carrinho não muda.

## Evidências

![Passo 7: resumo do pedido no chat](01-chat-resumo-do-pedido.png)

![Passo 8: "Added to your cart!" e contador do carrinho](02-carrinho-com-produto.png)

## Observações

Na página do produto, o botão "Add to cart" e o campo de quantidade ficam desabilitados (conferido em 30/11/2026). O defeito está só no fluxo do chat, que não confere o estoque.