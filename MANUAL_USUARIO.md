# Manual do Usuário — StockLab 1.5

## Introdução

**Nome do software:** StockLab.

**Finalidade:** controlar o estoque de um pequeno comércio: cadastrar produtos, registrar entradas e saídas e acompanhar os itens com estoque baixo.

**Perfil do usuário:** proprietário e administradores do comércio.

**Requisitos de acesso:** um navegador (Chrome, Firefox ou Edge) e um dos usuários de demonstração. Para abrir o sistema, siga a seção "Como executar" do [README](../README.md).

| Usuário | Senha |
|---|---|
| `adminastror` | `admin123` |
| `dono` | `dono123` |

---

## Procedimento 1: entrar no sistema

**Objetivo:** acessar o painel do StockLab.

1. Abra o StockLab (pelo endereço `http://localhost:4000` ou pelo arquivo `login.html`).
2. Digite o **nome de usuário** e a **senha**.
3. Se quiser conferir a senha digitada, clique em **Mostrar**.
4. Clique em **Entrar**.

**Resultado visível:** o painel "Visão geral do estoque" abre e o seu nome aparece no topo da página, ao lado do botão **Sair**.

Se o usuário ou a senha estiverem errados, aparece a mensagem *"Usuário ou senha incorretos"* e o campo de senha é limpo.

![Tela de login](img/01-login.png)

![Painel após o login](img/02-painel.png)

---

## Procedimento 2: cadastrar um produto

**Objetivo:** incluir um novo item no catálogo.

**Pré-condição:** estar logado no sistema.

1. No menu lateral, clique em **Produtos**.
2. Clique no botão **+ Novo produto**, no canto superior direito.
3. Preencha os campos:
   - **Nome do produto** (ex.: Pen drive 64GB);
   - **Código (SKU)** (ex.: INF-109);
   - **Categoria** (Informática, Escritório ou Acessórios);
   - **Preço unitário (R$)**;
   - **Quantidade** inicial em estoque.
4. Clique em **Salvar produto**.

**Resultado visível:** aparece a mensagem *"Produto cadastrado."* e o produto passa a aparecer na tabela, com a situação "Disponível", "Estoque baixo" ou "Sem estoque", conforme a quantidade. Os números da Visão geral são atualizados.

Se algum campo obrigatório estiver vazio, o próprio navegador mostra um aviso no campo que falta (ex.: "Preencha este campo") e nada é salvo.

![Janela de novo produto preenchida](img/04-novo-produto.png)

![Produto cadastrado na tabela](img/05-produto-cadastrado.png)

---

## Procedimento 3: registrar uma entrada ou saída

**Objetivo:** atualizar o estoque quando chega ou sai mercadoria.

**Pré-condição:** estar logado e ter pelo menos um produto ativo.

1. No menu lateral, clique em **Movimentações**.
2. Clique em **+ Registrar movimentação**.
3. Escolha o **produto**.
4. Em **Tipo de operação**, escolha **Entrada** (chegada de mercadoria) ou **Saída** (venda ou retirada).
5. Informe a **quantidade** e, se quiser, uma **observação** (ex.: Venda balcão).
6. Clique em **Registrar movimentação**.

**Resultado visível:** aparece *"Movimentação registrada com sucesso."*, a operação entra no topo do histórico e o estoque do produto é atualizado (no exemplo, o Pen drive passou de 10 para 7 unidades após a saída de 3).

Se a saída for maior do que o estoque disponível, aparece *"A quantidade solicitada supera o estoque disponível."* e nada é registrado.

![Janela de nova movimentação](img/06-nova-movimentacao.png)

![Histórico após registrar a saída](img/07-movimentacao-registrada.png)

---

## Outras funções disponíveis

- **Editar produto:** em Produtos, clique em **Editar** na linha do produto.
- **Desativar / Reativar:** em Produtos, o botão **Desativar** deixa o produto como "Inativo" sem apagá-lo. Para voltar, clique em **Reativar**.
- **Excluir definitivamente:** em Produtos, clique em **Editar** e depois em **Excluir**. O sistema pede o código de autorização (`1234`). Sem o código correto, nada é apagado.
- **Buscar e filtrar:** use o campo de busca (nome ou código) e o filtro de categoria.
- **Exportar CSV:** em Produtos, o botão **Exportar CSV** baixa a lista exibida para abrir no Excel.
- **Configurações:** escolha o tema claro ou escuro, o nível mínimo para alerta de estoque e o nome que aparece no topo. Clique em **Salvar configurações**; para voltar ao padrão, clique em **Restaurar padrão**.

![Tela de Configurações](img/08-configuracoes.png)

---

## Dúvidas e limitações

| Pergunta | Resposta |
|---|---|
| O sistema precisa de internet? | Não. Tudo funciona no próprio computador. |
| Os dados podem ser perdidos se o navegador for limpo? | **Sim.** Produtos, movimentações e configurações ficam salvos apenas no navegador usado. Limpar os dados do navegador, usar aba anônima ou outro computador começa do zero. |
| Existe login real? | **Não.** É uma tela demonstrativa de login, sem validação em servidor. Não use senhas reais. |
| O que faz o botão "Restaurar dados"? | Apaga as alterações e volta aos produtos de demonstração. Use apenas se necessário. |
| Mudei o preço ao editar e ele não mudou. | Limitação conhecida desta versão: o preço não é atualizado na edição. |
| A busca não encontrou o produto. | A busca diferencia maiúsculas de minúsculas. Digite como está no cadastro (ex.: "Mouse", e não "mouse"). |
| Onde comunicar um problema? | Criar um cartão no [quadro do Trello do projeto](https://trello.com/b/YIKjGzUQ/stock-lab-luiz), descrevendo o que aconteceu, em qual tela e a mensagem exibida. |
