# BUG-003 – [Home/Paginação] Ordenar na página 2 mostra a página 1

**STATUS:** Pendente de correção

**Registrado em:** 30/11/2026 · **Última verificação:** 30/11/2026

**Severidade:** Média · **Prioridade:** Média

**Componente:** Home – Sort + Paginação

**Casos de teste:** TS-TC-141

**Ambiente:** https://practicesoftwaretesting.com · versão no título da aba: v5.0 · Chrome versão 158.0.8127.107 (Versão oficial) · Windows 10

## Pré-condição

Usuário convidado (deslogado), na Home, sem filtros.

## Passos para reproduzir

1. Clicar no botão "2" da paginação.
2. Escolher "Name (Z - A)" no seletor "Sort".
3. Anotar os produtos exibidos e a página destacada na paginação.
4. Clicar em "1" e depois em "2".
5. Comparar a grade com o que foi anotado no passo 3.

## Resultado obtido

No passo 3 a grade mostra os primeiros produtos da nova ordenação
("Wood Saw", "Wood Carving Chisels", "Washers"...), que são os da
página 1, enquanto a paginação continua destacando a página 2.
No passo 4 a página 2 passa a mostrar outros produtos.

## Resultado esperado

Grade e paginação sempre correspondem: ou a ordenação volta para a
página 1 (com o botão "1" destacado), ou a página 2 mostra os produtos
da página 2 já ordenados.

## Evidências

![Passo 1: página 2 antes de ordenar](01-pagina-2-antes.png)

![Passo 3: página 2 destacada com os produtos da página 1](02-pagina-2-depois-de-ordenar.png)

![Passo 5: página 1 destacada com os produtos da página 2](03-pagina-1-depois-de-ordenar.png)

## Observações

Mesma família dos BUG-002 e BUG-004.
