# BUG-002 – [Home/Filtros] Campo Search fica vazio com a busca aplicada

**STATUS:** Pendente de correção

**Registrado em:** 30/11/2026 · **Última verificação:** 30/11/2026

**Severidade:** Baixa (usabilidade) · **Prioridade:** Média

**Componente:** Home – Search + filtro por categoria

**Casos de teste:** nenhum ainda

**Ambiente:** https://practicesoftwaretesting.com · versão no título da aba: v5.0 · Chrome versão 158.0.8127.107 (Versão oficial) · Windows 10

## Pré-condição

Usuário convidado (deslogado), na Home, sem filtros.

## Passos para reproduzir

1. No campo "Search", digitar "hammer" e clicar em "Search".
2. Observar o campo "Search" e o texto acima da grade.
3. Marcar a subcategoria "Sander" (a lista fica vazia).
4. Desmarcar "Sander".
5. Observar o campo "Search", o texto acima da grade e os produtos.

## Resultado obtido

- Passo 2: a grade mostra "Searched for: hammer" e "6 products found
  for 'hammer'", mas o campo "Search" já aparece vazio.
- Passo 5: o campo continua vazio e a grade passa a mostrar 7 produtos
  ("7 products found for 'hammer'"), incluindo "Sledgehammer", que não
  estava no resultado da busca do passo 2.

## Resultado esperado

- O campo "Search" mostra "hammer" enquanto a busca estiver aplicada;
  a lista só volta ao estado inicial ao clicar no "X".
- Ao desmarcar o filtro, a grade volta exatamente ao resultado da busca
  (os mesmos 6 produtos do passo 2).

## Evidências

![Passo 2: busca aplicada com o campo vazio](01-busca-campo-vazio.png)

![Passo 5: 7 produtos depois de desmarcar "Sander"](02-depois-de-desmarcar-sander.png)

## Observações

Mesma família dos BUG-003 e BUG-004: a interface não reflete o estado
atual da lista.
