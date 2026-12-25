# Contribuindo com o SDK Strateegia

Obrigado por querer ajudar! Issues e pull requests são bem-vindos, em português ou inglês.

## Antes de começar

- **Bug:** abra uma [issue](https://github.com/tklsn/strateegia-sdk/issues) com a versão do SDK, a do Node.js e os passos para reproduzir. Remova tokens, senhas e dados pessoais dos exemplos.
- **Mudança na API pública do SDK:** abra uma issue antes de escrever o código, para combinarmos a proposta.
- **Correção pequena:** pode abrir o pull request direto.
- **Falha de segurança:** não abra issue. Siga o [SECURITY.md](SECURITY.md).

## Preparando o ambiente

Você precisa do Node.js 22 ou superior e do pnpm (a versão está no `package.json`; `corepack enable` cuida disso).

```bash
pnpm install
pnpm test
pnpm build
```

Os testes usam respostas simuladas: não precisam de credenciais nem acessam a API.

## Código gerado

Os arquivos `src/*/index.ts` são gerados a partir da especificação OpenAPI pública da API. **Não os edite manualmente**, porque a próxima geração apaga a mudança. Para atualizá-los:

```bash
pnpm generate            # todos os serviços
pnpm generate projects   # só um serviço
```

Para mudar o formato do código gerado, altere `generate.cjs`. Erros na própria especificação precisam ser corrigidos na API.

### Nomes dos métodos

O `method-names.json` registra o nome do método de cada endpoint, e o gerador o atualiza sozinho. **Não altere nem apague um nome já publicado**: isso quebra quem usa o SDK. Nomes de endpoints removidos também ficam no arquivo, para não serem reaproveitados.

Endpoints novos recebem o nome da especificação ou, se ele já estiver em uso, o nome seguido do recurso (`delete` → `deleteCreditRecurrence`). Se um nome novo não ficar claro, edite-o no arquivo antes de publicar e gere de novo.

## Commits

Seguimos o [Conventional Commits](https://www.conventionalcommits.org/), porque a versão e o changelog são gerados a partir das mensagens:

```text
feat: adiciona um método
fix: corrige a serialização de datas
feat!: remove um método (mudança incompatível)
```

## Pull requests

1. Crie uma branch a partir do `main`.
2. Rode `pnpm test` e `pnpm build`.
3. Abra o pull request explicando o que mudou e por quê, e avise se quebra a compatibilidade.

Não altere a versão nem o `CHANGELOG.md`: isso acontece no release. O merge não publica nada.

Ao contribuir, você concorda em licenciar sua contribuição sob a [licença MIT](LICENSE).

## Publicar uma versão

Só para quem administra o repositório. Para publicar o que já está no `main`:

```bash
pnpm release
```

O comando calcula a versão pelos commits, atualiza o `CHANGELOG.md` e envia o commit e a tag. A tag dispara o workflow que testa, publica no GitHub Packages e cria a release, marcada como **Latest**.
