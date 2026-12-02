# BUG-004 – [Home/Filtros] "X" da busca não volta o seletor Sort ao padrão

**STATUS:** Pendente de correção

**Registrado em:** 30/11/2026 · **Última verificação:** 30/11/2026

**Severidade:** Baixa · **Prioridade:** Média

**Componente:** Home – Sort + Search

**Casos de teste:** TS-TC-142

**Ambiente:** https://practicesoftwaretesting.com · versão no título da aba: v5.0 · Chrome versão 158.0.8127.107 (Versão oficial) · Windows 10

## Pré-condição

Usuário convidado (deslogado), na Home, sem filtros.
Acontece com ou sem uma busca feita antes.

## Passos para reproduzir

1. Escolher "Name (Z - A)" no seletor "Sort".
2. Clicar no botão "X" ao lado do campo de busca.
3. Observar a ordem da grade e o valor do seletor "Sort".

## Resultado obtido

A grade volta à ordem padrão ("Combination Pliers", "Pliers",
"Bolt Cutters"...), mas o seletor continua mostrando "Name (Z - A)".

## Resultado esperado

O seletor volta à opção vazia (padrão), coerente com a ordem exibida.
Ou, se a regra for manter a ordenação, a grade continua de Z a A.

## Evidências

![Passo 1: grade ordenada de Z a A](01-ordenado-z-a.png)

![Passo 3: ordem padrão com o seletor em "Name (Z - A)"](02-depois-do-x.png)

## Observações

Mesma família dos BUG-002 e BUG-003.
