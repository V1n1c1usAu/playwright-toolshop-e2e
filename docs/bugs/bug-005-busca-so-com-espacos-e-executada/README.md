# BUG-005 – [Home/Busca] Busca só com espaços é executada

**STATUS:** Pendente de correção

**Registrado em:** 02/12/2026 · **Última verificação:** 02/12/2026

**Severidade:** Baixa · **Prioridade:** Baixa

**Componente:** Home – Search

**Casos de teste:** TS-TC-144

**Ambiente:** https://practicesoftwaretesting.com · versão no título da aba: v5.0 · Chromium 156.0.8078.100 (navegador integrado do app Claude) · Windows 10

## Pré-condição

Usuário convidado (deslogado), na Home, sem filtros.

## Passos para reproduzir

1. No campo "Search", digitar só espaços (ex.: 5 espaços).
2. Clicar no botão "Search".
3. Observar a grade e o texto acima dela.

## Resultado obtido

A busca é executada (o site faz uma chamada à API de busca). A lista de
produtos some e a grade mostra "Searched for:" sem termo,
"0 products found for ' '" e "There are no products found.".

## Resultado esperado

Busca só com espaços é tratada como campo vazio: nenhuma busca é feita,
a lista continua como estava e nenhuma mensagem aparece.

## Evidências

![Passo 1: campo só com espaços (selecionados para aparecerem)](01-campo-so-com-espacos.png)

![Passo 3: busca executada sem termo e lista vazia](02-resultado-busca-com-espacos.png)

## Observações

- Com o campo vazio, clicar em "Search" não faz nada (TS-TC-143): esse
  é o comportamento esperado também para só espaços.
- Com espaços antes e depois de um termo ("  hammer  "), a busca
  funciona e traz os mesmos 6 produtos de "hammer" (TS-TC-145).
- Prints feitos em 02/12/2026, com janela de 1280×800.
