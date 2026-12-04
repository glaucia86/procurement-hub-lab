<div align="center">
  <h1>Procurement Hub Lab</h1>
  <p><strong>De um incidente de aprovação a um pull request verificado</strong></p>
  <p>Investigue uma falha de orçamento em um app de compras, implemente uma correção e prove o resultado com testes e dados do PostgreSQL.</p>
  <p>
    <a href="https://glaucia86.github.io/procurement-hub-lab/pt-br/"><strong>Tutorial em português</strong></a>
    · <a href="https://glaucia86.github.io/procurement-hub-lab/es/"><strong>Tutorial en español</strong></a>
    · <a href="https://glaucia86.github.io/procurement-hub-lab/en/"><strong>English tutorial</strong></a>
  </p>
  <img src="assets/procurement-hub.webp" width="920" alt="Painel do Procurement Hub com a fila de aprovações, o orçamento disponível e os detalhes da compra selecionada">
  <p><sub>Ambiente de demonstração do Procurement Hub com dados fictícios.</sub></p>
</div>

> A publicação inicial do tutorial e dos downloads aguarda o merge. [Acompanhe o PR #25](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/pull/25)

## O desafio

Duas solicitações de **US$ 7.000** disputam o orçamento de um centro de custo. As aprovações acontecem ao mesmo tempo e estouram o orçamento.

| Orçamento inicial | Total comprometido | Excesso |
| --- | --- | --- |
| US$ 10.000 | US$ 14.000 | **US$ 4.000** |

Esse é o incidente **PH-42**. Seu trabalho é investigar o que aconteceu e corrigir o fluxo para que o orçamento seja respeitado, preservando os limites de aprovação, a separação entre empresas e o histórico de auditoria.

Você faz o exercício no seu computador, no seu ritmo. O tutorial inclui explicações curtas, botões para copiar comandos, resultados esperados e dicas que você pode abrir quando precisar. Basta saber o básico de Git e terminal. Você pode trabalhar por conta própria ou com um assistente de código.

## Início rápido

### 1. Prepare as ferramentas

| Ferramenta | Para que serve |
| --- | --- |
| [Git 2.40 ou superior](https://git-scm.com/install/) | Abre a edição inicial e registra sua tentativa em uma branch própria. |
| [Bun 1.4.5](https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5) | Instala as dependências fixadas e executa o app e os testes. |
| [Docker Compose v2](https://docs.docker.com/compose/install/) | Inicia um PostgreSQL local com dados fictícios. |

Inicie o Docker e confirme que o Bun está na versão `1.4.5`.

```sh
git --version
bun --version
docker compose version
docker info
```

### 2. Baixe a edição inicial

Salve **`starter.bundle`** e **`manifest.json`** na mesma pasta. Use os dois arquivos da mesma versão. [Downloads da Release](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/releases/tag/lab-v1.0.0)

Abra um terminal na pasta onde salvou os arquivos.

```sh
git clone --branch workshop/starter --single-branch --no-tags ./starter.bundle procurement-hub-lab
cd procurement-hub-lab
git rev-parse HEAD
git rev-list --count HEAD
```

O SHA deve coincidir com `starter.commit` no manifesto. A última linha deve mostrar `1`. Depois de conferir, crie sua branch e remova a referência ao arquivo de origem.

```sh
git switch -c fix/ph42-my-attempt
git remote remove origin
```

### 3. Abra o Procurement Hub

Copie a configuração local na pasta do laboratório.

**Windows · PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS e Ubuntu · Bash ou zsh**

```sh
cp .env.example .env
```

```sh
bun install --frozen-lockfile
bun run lab:bootstrap
bun run dev
```

Mantenha o servidor aberto. Em outro terminal, na mesma pasta, confira se o app e o banco estão prontos.

```sh
bun run lab:doctor
```

Procure `"status":"pass"` e `"healthStatus":200`. No app, escolha **Northstar Requester** para entrar no painel. [Abrir o app local](http://127.0.0.1:3000/home)

## Continue o exercício

| Etapa | O que você faz |
| --- | --- |
| **Investigar** | Leia o caso e defina qual regra de orçamento deve continuar verdadeira quando aprovações acontecem juntas. |
| **Corrigir** | Implemente sua proposta e use um teste de regressão para conferir o estado gravado no banco. |
| **Verificar** | Rode a verificação completa e confira o resultado, o SHA do commit e os relatórios que ficam após a limpeza. |
| **Registrar** | Prepare um rascunho de PR para outra pessoa reproduzir sua verificação e encerre o ambiente. |

Retome na etapa de investigação no idioma que preferir. [Português](https://glaucia86.github.io/procurement-hub-lab/pt-br/#investigate) · [Español](https://glaucia86.github.io/procurement-hub-lab/es/#investigate) · [English](https://glaucia86.github.io/procurement-hub-lab/en/#investigate)

## Código, guia e licenças

O código do app, as especificações de engenharia e as Releases estão no [repositório do Procurement Hub](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop). A edição inicial tem histórico próprio para você concluir o exercício antes de consultar a referência.

Criado por Glaucia Lemos. O código original usa MIT e o conteúdo original do tutorial usa CC BY 4.0. [Autoria](https://github.com/glaucia86) · [Licença do código](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/blob/main/LICENSE) · [Licença do guia](https://creativecommons.org/licenses/by/4.0/)
