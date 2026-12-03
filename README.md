# StockLab 1.5

Sistema web simples para controle de estoque de um pequeno comércio: cadastro de produtos, entradas e saídas de mercadorias e alertas de estoque baixo.

> Software fictício, desenvolvido como atividade de Projetos de Software (SENAI).

## Identificação

| Item | Informação |
|---|---|
| Projeto | StockLab |
| Versão analisada | 1.5 — último commit `2025483` (01/12/2026) |
| Equipe / responsáveis | [PREENCHER: nome da equipe e integrantes] |
| Repositório | [https://github.com/Carlos27spec/StockLab](https://github.com/Carlos27spec/StockLab) |
| Quadro do projeto (Trello) | [https://trello.com/b/YIKjGzUQ/stock-lab-luiz](https://trello.com/b/YIKjGzUQ/stock-lab-luiz) |
| Data da documentação | 03/12/2026 |
| Objetivo | Permitir a gestão simplificada de produtos e das movimentações de estoque |
| Público-alvo | Proprietário e administradores de um comércio de bairro |
| Status | Em desenvolvimento — entrega parcial da versão 1.5 |

## Escopo

**Funcionalidades prontas (testadas nesta versão):**

- Tela de login **demonstrativa** (sem autenticação real) e botão Sair.
- Visão geral com produtos cadastrados, unidades em estoque, valor total do estoque e produtos com alerta.
- Cadastro, edição e busca de produtos, com filtro por categoria e exportação para CSV.
- Desativar e reativar produtos (o produto não é apagado).
- Exclusão definitiva de produto somente com código de autorização.
- Registro de entradas e saídas, com histórico de movimentações.
- Tela de Configurações: tema claro/escuro, nível mínimo para alerta de estoque e nome de exibição.

**Regras implementadas:**

- Uma saída não pode ser maior do que o estoque disponível.
- A saída desconta a quantidade do estoque; a entrada soma.
- Produto inativo não aparece em "Estoque em atenção" e não pode receber movimentações.
- O painel só abre com uma sessão de login ativa.

**Fora do escopo ou pendente:** veja [Limitações conhecidas](#limitações-conhecidas) e o [CHANGELOG](CHANGELOG.md).

## Tecnologias e pré-requisitos

| Aspecto | Utilizado |
|---|---|
| Linguagens | HTML, CSS e JavaScript (sem frameworks) |
| Ferramentas | VS Code, navegador, terminal |
| Dependências | Nenhuma biblioteca externa. O Node.js é necessário **apenas** para usar o `server.js` |
| Ambiente | Navegador moderno (Chrome, Firefox ou Edge). Não precisa de internet |
| Armazenamento | `localStorage` e `sessionStorage` do navegador (não há banco de dados nem API) |

## Como executar

Existem duas formas. As duas usam os mesmos arquivos.

### Forma 1 — com o servidor local (recomendada)

1. **Pré-requisito:** ter o [Node.js](https://nodejs.org/) instalado. Para conferir, rode `node -v` no terminal.
2. **Arquivos:** baixe a pasta do projeto ou clone o repositório:
   ```bash
   git clone https://github.com/Carlos27spec/StockLab.git
   cd StockLab
   ```
3. **Instalação de dependências:** não é necessária (o projeto não usa `npm install`).
4. **Configuração:** confira se existe o arquivo `.env` na pasta. Se não existir, copie o modelo:
   ```bash
   cp .env.example .env
   ```
5. **Inicialização:** abra o terminal dentro da pasta do projeto e rode:
   ```bash
   node server.js
   ```
6. **Acesso:** abra no navegador o endereço que aparecer no terminal, `http://localhost:4000` (a porta é definida em `PORT`, no `.env`).
7. **Como saber que funcionou:** o terminal mostra `StockLab rodando em http://localhost:4000` e o navegador abre a tela de login.

### Forma 2 — sem servidor

1. Abra a pasta do projeto.
2. Dê dois cliques no arquivo `login.html` (ou abra o `index.html`, que leva ao login).
3. Nessa forma, a chave da sessão vem do arquivo `env.js`, e não do `.env`.

> O `LEIA-ME.txt` descreve a forma de abrir a versão original 1.4. Para a versão 1.5, siga este README.

### Acesso de demonstração

| Usuário | Senha | Perfil |
|---|---|---|
| `adminastror` | `admin123` | Administrador |
| `dono` | `dono123` | Proprietário |

Código para exclusão definitiva de produto: `1234`.

> **Atenção:** o login é apenas demonstrativo. Usuários e senhas ficam no código (`login.js`) e não há validação em servidor. Não use senhas reais.

### Problemas comuns

| Problema | Solução |
|---|---|
| `Faltou SESSION_KEY no arquivo .env` | O `.env` não está na pasta ou está com outro nome (`env`, `.env.txt`). Rode `ls -la` e renomeie para `.env` |
| O site abre na porta errada | Em `PORT`, coloque só o número (ex.: `PORT=4000`), não o endereço completo |
| Mensagem "Não foi possível ler as configurações do arquivo .env" | O `env.js` está faltando na pasta. Copie-o de volta ou use a Forma 1 |
| `node: comando não encontrado` | Instale o Node.js ou use a Forma 2 |
| Os dados sumiram | Os dados ficam no navegador. Outro navegador, aba anônima ou limpeza de dados começa do zero |

## Estrutura de arquivos

```
StockLab/
├── login.html        Tela de login (estrutura)
├── login.css         Visual da tela de login
├── login.js          Usuários de demonstração e início da sessão
├── index.html        Painel: menu, telas, tabelas e janelas
├── styles.css        Visual do painel e tema escuro
├── app.js            Regras, cálculos, telas e dados salvos do painel
├── env.js            Chave da sessão (usado ao abrir sem servidor)
├── server.js         Servidor local que lê o .env e abre o site
├── .env              Configurações locais (PORT, SESSION_KEY) — não vai para o GitHub
├── .env.example      Modelo do .env
├── .gitignore        Impede o envio do .env ao GitHub
├── LEIA-ME.txt       Instruções originais da versão 1.4 (mantido sem alteração)
├── Roteiro_Alunos_StockLab.pdf  Roteiro original da atividade
├── README.md         Este arquivo
├── CHANGELOG.md      Histórico de mudanças
└── docs/
    ├── ARQUITETURA.md     Componentes, fluxo e dados
    ├── MANUAL_USUARIO.md  Como usar o sistema
    └── img/               Capturas de tela reais
```

## Limitações conhecidas

- O login e o código de exclusão são demonstrativos e ficam visíveis no código.
- Os dados ficam somente no navegador em uso; não são compartilhados entre computadores.
- Ao editar um produto, o novo **preço** não é salvo.
- A busca diferencia maiúsculas de minúsculas ("mouse" não encontra "Mouse sem fio Pro").
- Os cards "Produtos cadastrados" e "Produtos com alerta" também contam produtos inativos.

## Documentação

- [Arquitetura](docs/ARQUITETURA.md)
- [Manual do usuário](docs/MANUAL_USUARIO.md)
- [Histórico de mudanças](CHANGELOG.md)
- Quadro do projeto no Trello: [https://trello.com/b/YIKjGzUQ/stock-lab-luiz](https://trello.com/b/YIKjGzUQ/stock-lab-luiz)
- Repositório no GitHub: [https://github.com/Carlos27spec/StockLab](https://github.com/Carlos27spec/StockLab)
