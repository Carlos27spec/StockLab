# Histórico de mudanças (CHANGELOG)

Todas as mudanças relevantes do StockLab são registradas aqui.
Formato inspirado no [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [1.5.0] — em desenvolvimento (entrega parcial) — 26/11/2026 a 03/12/2026

### Adicionado
- Tela de login **demonstrativa** em arquivos próprios (`login.html`, `login.css`, `login.js`), com botão para mostrar a senha e mensagens de erro. Não há autenticação real.
- Botão **Sair** e nome do usuário no topo do painel.
- Redirecionamento automático para o login quando não há sessão ativa.
- Tela de **Configurações**: tema claro/escuro, nível mínimo para alerta de estoque e nome de exibição, com a mensagem "Configurações salvas com sucesso".
- Botão **Reativar** para produtos desativados.
- Botão **Excluir** dentro da janela de edição, protegido por código de autorização.
- Arquivos de configuração `.env`, `.env.example`, `env.js`, `.gitignore` e servidor local `server.js`.
- Documentação: `README.md`, `docs/ARQUITETURA.md`, `docs/MANUAL_USUARIO.md` e este `CHANGELOG.md`, com capturas reais em `docs/img/`.
- Arquivo `.env.example`, modelo do `.env` para quem baixa o projeto.

### Alterado
- O botão **Excluir** da tabela de produtos virou **Desativar**: o produto fica "Inativo" em vez de ser apagado.
- Produtos inativos não aparecem em "Estoque em atenção" nem na lista de movimentação.
- O limite de "Estoque baixo" deixou de ser fixo (5) e passou a ser definido em Configurações.
- Versão exibida no sistema atualizada de 1.4 para 1.5.
- O `server.js` passou a bloquear qualquer arquivo ou pasta oculta (como `.env` e `.git`).

### Corrigido
- O arquivo `gitignore` foi renomeado para `.gitignore` (sem o ponto, o Git não ignorava o `.env`), e o `.env` foi retirado do repositório.
- Registrar uma **saída** agora desconta a quantidade do estoque (antes só ficava no histórico).
- O card **Valor em estoque** agora multiplica o preço pela quantidade de cada produto (antes somava só o preço unitário: R$ 4.383,10 → R$ 25.072,00 com os dados de demonstração).

### Pendente
- Ao editar um produto, o novo **preço** não é salvo (`saveProduct`, em `app.js`). Pode ser demanda de outra equipe; combinar antes de corrigir.
- A busca diferencia maiúsculas de minúsculas.
- Os cards "Produtos cadastrados" e "Produtos com alerta" contam produtos inativos.
- Login e código de exclusão sem validação em servidor.
- Preencher os IDs dos cartões do Trello na tabela abaixo.

## Rastreabilidade com o Trello

Quadro: [https://trello.com/b/YIKjGzUQ/stock-lab-luiz](https://trello.com/b/YIKjGzUQ/stock-lab-luiz) · Repositório: [https://github.com/Carlos27spec/StockLab](https://github.com/Carlos27spec/StockLab)

| ID no Trello | O que mudou | Commit | Data | Arquivos afetados | Situação |
|---|---|---|---|---|---|
| [STOCK-___] | Trocar Excluir por Desativar/Reativar | [`31594ed`](https://github.com/Carlos27spec/StockLab/commit/31594ed) | 26/11/2026 | `app.js` | Concluído |
| [STOCK-___] | Exclusão definitiva com código | [`17623c5`](https://github.com/Carlos27spec/StockLab/commit/17623c5) | 27/11/2026 | `app.js`, `index.html` | Concluído |
| [STOCK-___] | Corrigir a saída de itens | [`5d6de99`](https://github.com/Carlos27spec/StockLab/commit/5d6de99) | 27/11/2026 | `app.js` | Concluído |
| [STOCK-___] | Corrigir o valor do estoque no painel | [`a48395a`](https://github.com/Carlos27spec/StockLab/commit/a48395a) | 27/11/2026 | `app.js` | Concluído |
| [STOCK-___] | Tela de login demonstrativa | [`c098515`](https://github.com/Carlos27spec/StockLab/commit/c098515), [`f9bcfc2`](https://github.com/Carlos27spec/StockLab/commit/f9bcfc2) | 30/11 e 01/12/2026 | `login.html`, `login.css`, `login.js`, `app.js`, `index.html`, `styles.css` | Concluído (demonstrativo) |
| [STOCK-___] | Tela de Configurações | [`2c71b4e`](https://github.com/Carlos27spec/StockLab/commit/2c71b4e), [`2025483`](https://github.com/Carlos27spec/StockLab/commit/2025483) | 01/12/2026 | `index.html`, `styles.css`, `app.js` | Concluído |
| [STOCK-___] | Configuração por `.env` e servidor local | [`2025483`](https://github.com/Carlos27spec/StockLab/commit/2025483) | 01/12/2026 | `.env`, `env.js`, `server.js`, `login.js`, `app.js` | Concluído |
| [STOCK-___] | Documentação da Aula 6 e correção do `.gitignore` | commit desta entrega | 03/12/2026 | `README.md`, `CHANGELOG.md`, `docs/`, `.gitignore`, `.env.example` | Concluído |
| [STOCK-___] | Preço não é salvo ao editar produto | — | — | `app.js` | Pendente |

## [1.4] — versão original

- Versão entregue para a equipe no início do projeto (commit [`62c5ed8`](https://github.com/Carlos27spec/StockLab/commit/62c5ed8), 26/11/2026): `index.html`, `styles.css` e `app.js`, com dados salvos no navegador.
