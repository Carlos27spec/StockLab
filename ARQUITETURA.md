# Arquitetura — StockLab 1.5

Este documento descreve como o StockLab 1.5 funciona **na versão atual da equipe**, com base nos arquivos do projeto.

## Visão geral

O StockLab é um site estático: todo o processamento acontece no navegador do usuário. Não existe banco de dados nem API. O `server.js` é opcional e serve apenas para abrir os arquivos e ler o `.env`.

```mermaid
flowchart LR
    U[Usuário] --> N[Navegador]
    N --> L["Tela de login<br/>login.html + login.css + login.js"]
    L -- login correto --> P["Painel<br/>index.html + styles.css + app.js"]
    P -- Sair ou sem sessão --> L
    P --> LS[("localStorage<br/>produtos, movimentações<br/>e configurações")]
    L --> SS[("sessionStorage<br/>sessão do usuário")]
    P --> SS
    S["server.js (opcional)"] -. lê .-> E[".env"]
    S -. entrega /env.js .-> N
```

Versão em texto do mesmo diagrama:

```
Usuário → Navegador → login.html/css/js ──(login correto)──► index.html + styles.css + app.js
                            │                                      │
                            ▼                                      ▼
                     sessionStorage                          localStorage
                  (nome e iniciais do usuário)     (produtos, movimentações, configurações)

Opcional: node server.js → lê o .env → entrega o site e o /env.js em http://localhost:4000
```

## Componentes e arquivos

| Arquivo | Responsabilidade |
|---|---|
| `login.html` | Estrutura da tela de login: campos de usuário e senha, botão Entrar e botão Mostrar senha |
| `login.css` | Visual da tela de login |
| `login.js` | Lista de usuários de demonstração (`USERS`), conferência do login, criação da sessão e redirecionamento para o painel |
| `index.html` | Estrutura do painel: menu lateral, abas (Visão geral, Produtos, Movimentações, Configurações, Sobre), tabelas e janelas de cadastro |
| `styles.css` | Visual do painel, layout responsivo e tema escuro (classe `dark` no `<body>`) |
| `app.js` | Toda a lógica do painel: verificação da sessão, troca de abas, cálculos do painel, cadastro/edição/desativação/exclusão de produtos, movimentações, exportação CSV e configurações |
| `env.js` | Define `window.ENV.SESSION_KEY` quando o site é aberto sem servidor |
| `server.js` | Servidor Node.js opcional: lê o `.env`, entrega os arquivos, gera o `/env.js` e bloqueia arquivos ocultos (`.env`, `.git` etc.) |
| `.env` / `.env.example` | Configurações locais (`PORT`, `SESSION_KEY`) e o modelo para quem baixa o projeto |

## Origem e persistência dos dados

| Dado | Origem | Onde é salvo | Chave | Quando some |
|---|---|---|---|---|
| Produtos e movimentações | Dados de demonstração no `app.js` + o que o usuário cadastra | `localStorage` | `stocklab.demo.v14` | Ao limpar os dados do navegador ou clicar em "Restaurar dados" |
| Configurações (tema, alerta, nome) | Tela de Configurações | `localStorage` | `stocklab.settings` | Ao limpar os dados do navegador ou clicar em "Restaurar padrão" |
| Sessão (nome e iniciais) | Tela de login | `sessionStorage` | valor de `SESSION_KEY` (nesta versão, `stocklab.sessao.equipe1`) | Ao fechar o navegador ou clicar em Sair |

A senha **não** é salva em nenhum lugar do navegador. A chave dos produtos continua como `stocklab.demo.v14` (nome da versão 1.4) para não perder os dados já cadastrados.

## Dependências entre telas e arquivos

- `index.html` depende do `env.js` (ou do `/env.js` gerado pelo `server.js`) para saber a chave da sessão. Sem ele, o painel mostra uma mensagem de erro.
- `app.js` só exibe o painel se existir uma sessão criada pelo `login.js`; caso contrário, redireciona para `login.html`.
- O `login.js` e o `app.js` precisam usar a **mesma** `SESSION_KEY`.
- O nível mínimo definido em Configurações altera o card "Produtos com alerta", a lista "Estoque em atenção" e a situação "Estoque baixo" na tabela de produtos.
- O tema e o nome de exibição valem para todas as abas do painel.
- Todos os arquivos precisam estar na mesma pasta.

## Decisões e riscos

| Decisão | Motivo | Impacto | Risco / pendência |
|---|---|---|---|
| Manter o armazenamento no navegador (`localStorage`) | Projeto didático, sem servidor nem banco | Funciona sem instalação e sem internet | Dados presos a um navegador; podem ser perdidos ao limpar o navegador |
| Login apenas demonstrativo | Mostrar o fluxo de acesso sem criar back-end | Organiza a navegação entre as telas | Não é autenticação segura: usuários e senhas ficam visíveis no `login.js` |
| Desativar em vez de excluir | Evitar a perda acidental de produtos | Histórico e cadastro preservados | — |
| Exclusão definitiva com código | Restringir a remoção a quem tem autorização | Reduz exclusões indevidas | O código `1234` fica visível no `app.js` |
| Configurações salvas no navegador | Preferências simples, sem dados sensíveis | Ajustes continuam ao recarregar a página | Cada navegador tem suas próprias configurações |
| Usar `.env` + `server.js` | Separar configurações do código | Porta e chave da sessão ajustáveis sem editar o código | O `env.js` precisa ser mantido igual ao `.env` quando o site é aberto sem servidor |

**Para uma versão de produção**, seria necessário: validar o login em um servidor, controlar a sessão no servidor (com expiração), guardar as senhas protegidas por hash e salvar produtos e movimentações em um banco de dados.
