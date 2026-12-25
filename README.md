# SDK Strateegia

SDK em TypeScript para a API do [Strateegia](https://app.strateegia.digital), com clientes tipados gerados a partir da especificação OpenAPI. Funciona com ESM e CommonJS.

| Classe | URL base | Documentação da API |
| --- | --- | --- |
| `Users` | `https://api.strateegia.digital/users` | [Swagger](https://api.strateegia.digital/users/swagger-ui/index.html) |
| `Projects` | `https://api.strateegia.digital/projects` | [Swagger](https://api.strateegia.digital/projects/swagger-ui/index.html) |
| `Tools` | `https://api.strateegia.digital/tools` | [Swagger](https://api.strateegia.digital/tools/swagger-ui/index.html) |
| `Templates` | `https://api.strateegia.digital/templates` | [Swagger](https://api.strateegia.digital/templates/swagger-ui/index.html) |
| `Notifications` | `https://api.strateegia.digital/notifications` | [Swagger](https://api.strateegia.digital/notifications/swagger-ui/index.html) |
| `Support` | `https://api.strateegia.digital/support` | [Swagger](https://api.strateegia.digital/support/swagger-ui/index.html) |
| `Llm` | `https://api.strateegia.digital/llm` | [Swagger](https://api.strateegia.digital/llm/swagger-ui/index.html) |

## Instalação

O pacote é publicado no GitHub Packages, que exige autenticação mesmo para pacotes públicos. Crie um [token clássico](https://github.com/settings/tokens) com o escopo `read:packages`, exporte-o como `GITHUB_TOKEN` e adicione ao `.npmrc` do seu projeto:

```ini
@tklsn:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Depois, instale:

```bash
npm install @tklsn/strateegia-sdk
```

## Inicialização

O SDK exporta uma classe para cada serviço da API. Os métodos ficam agrupados em `v1` e retornam a resposta do [axios](https://axios-http.com) (o conteúdo está em `data`).

Primeiro, autentique-se com e-mail e senha:

```javascript
import { Users } from "@tklsn/strateegia-sdk";

const basic = Buffer.from(`${email}:${password}`).toString("base64");

const { data } = await new Users().v1.signIn(
  { keep_connected: true },
  { headers: { Authorization: `Basic ${basic}` } }
);

let tokens = data;

// Contas com verificação em duas etapas recebem um desafio em vez dos tokens
if ("challenge_token" in data) {
  const response = await new Users().v1.verifyTwoFactor({
    challenge_token: data.challenge_token,
    code, // código de 6 dígitos recebido pelo usuário
    trust_device: false,
  });
  tokens = response.data;
}

const { access_token, refresh_token } = tokens;
```

Depois, crie os clientes com o token. O `securityWorker` adiciona o cabeçalho a cada requisição autenticada:

```javascript
import { Projects, Users } from "@tklsn/strateegia-sdk";

const config = {
  securityWorker: (token) =>
    token ? { headers: { Authorization: `Bearer ${token}` } } : {},
};

const users = new Users(config);
const projects = new Projects(config);

users.setSecurityData(access_token);
projects.setSecurityData(access_token);
```

O construtor também aceita as opções do axios, como `baseURL` e `timeout`.

## Funcionalidades Principais

### Projetos

```javascript
// Projetos do usuário, agrupados por laboratório
const { data: labs } = await projects.v1.getAllProjectsByUser({
  pageable: { page: 0, size: 20 },
});

const { data: project } = await projects.v1.getProjectById(projectId);
```

### Mapas

```javascript
// Os mapas de um projeto vêm nos detalhes do projeto
const { data: project } = await projects.v1.getProjectById(projectId);
console.log(project.maps);

const { data: map } = await projects.v1.getMapById(mapId);
```

### Usuários

```javascript
// Usuário autenticado
const { data: me } = await users.v1.getUserById();
```

### Notificações

```javascript
import { Notifications } from "@tklsn/strateegia-sdk";

const notifications = new Notifications(config);
notifications.setSecurityData(access_token);

const { data: page } = await notifications.v1.getFlowNotifications({
  pageable: { page: 0, size: 20 },
});
```

`Support` e `Llm` são inicializados da mesma forma.

### Endpoints ainda sem método

A API pode ter endpoints mais novos que o SDK. Consulte o Swagger do serviço e use `request`, que aproveita a mesma autenticação:

```javascript
const { data } = await projects.request({
  path: "/v1/novo-endpoint",
  method: "GET",
  secure: true,
});
```

## Tratamento de Erros

Respostas de erro lançam um `AxiosError`:

```javascript
try {
  await projects.v1.getProjectById(projectId);
} catch (error) {
  console.error("Erro ao obter projeto:", error.response?.status, error.message);
}
```

Sem um token válido, a maioria dos serviços responde `403` ("Access Denied"), e não `401`; o `Llm` responde `401`. Se receber um desses erros, confira primeiro se chamou `setSecurityData` no cliente e se o `securityWorker` está configurado.

## Migração da versão 1.x

A versão 2.0.0 acompanha mudanças incompatíveis da API. Parte delas já tinha saído por engano na 1.0.5, publicada como patch. Se você usa a 1.0.5, veja só a tabela "A partir da 1.0.5".

**Campos em snake_case.** Os tipos de `Users`, `Tools` e `Templates` passaram de camelCase para snake_case (ex.: `accessToken` → `access_token`, `keepConnected` → `keep_connected`).

**Métodos que mudaram de endpoint.** Atenção: estes nomes continuam existindo, mas agora chamam outro recurso, e alguns excluem dados.

A partir da 1.0.4 ou anterior:

| Classe | Uso até a 1.0.4 | Substituir por | O nome antigo agora |
| --- | --- | --- | --- |
| `Projects` | `create` (resumo GPT de questão) | `create1` | cria um status point |
| `Projects` | `delete1` (resumo GPT de questão) | `delete4` | exclui um status point |
| `Projects` | `deleteComment` (monitor point) | `deleteComment1` | exclui comentário de assistente |
| `Projects` | `enableIncognitoMode` / `disableIncognitoMode` (essay point) | `enableIncognitoMode1` / `disableIncognitoMode1` | altera um status point |
| `Projects` | `gpt.generate` | `gpt.generate2` | — |
| `Users` | `list` (provedores de login) | `list1` | lista recorrências de crédito |
| `Users` | `create` (provedor de login) | `create1` | cria uma recorrência de crédito |
| `Users` | `delete` (credencial do usuário) | `delete1` | exclui uma recorrência de crédito |

A partir da 1.0.5:

| Classe | Uso na 1.0.5 | Substituir por | O nome antigo agora |
| --- | --- | --- | --- |
| `Projects` | `open` (status point) | `open1` | abre uma conversa direta |
| `Projects` | `delete2` (resultado de comitê) | `delete3` | exclui uma conversa direta |
| `Projects` | `delete3` (resumo GPT de questão) | `delete4` | exclui um resultado de comitê |
| `Users` | `list` (provedores de login) | `list1` | lista recorrências de crédito |
| `Users` | `create` (provedor de login) | `create1` | cria uma recorrência de crédito |
| `Users` | `delete` (credencial do usuário) | `delete1` | exclui uma recorrência de crédito |

**Métodos renomeados.**

| Classe | Antes | Agora |
| --- | --- | --- |
| `Projects` | `enableSingleResponseMode` / `disableSingleResponseMode` | `enableMultipleResponseMode` / `disableMultipleResponseMode` |
| `Projects` | `getAllAssistantsById` | `getAllPublicAssistants` |
| `Users` | `getNewsByJourneyIds1` | `getNewsByJourneyIds` |
| `Users` | `getAllByNameOrUsername` | `getAllByNameOrUsernameOrEmail` |

**Métodos removidos.** Os endpoints `/v1/transactions` saíram da API: `listTransactions`, `debitCoins`, `transferCoins`, `transferCoinsByProject`, `grantBonus`, `grantBonusForEmail` e `grantBonusForProject`.

**Parâmetros de consulta.** `pageable` agora é enviado como `page=0&size=20`, conforme a especificação, e não mais como `pageable[page]=0`. Para outro formato, passe `paramsSerializer` no construtor.

## Desenvolvimento

O código em `src/*/index.ts` é gerado a partir da especificação OpenAPI da API; não o edite manualmente. Para atualizá-lo:

```
pnpm generate
pnpm build
pnpm test
```

Para atualizar só um serviço, use `pnpm generate projects`. Rotas internas de serviços novos não entram no SDK, e o serviço de cobrança (`billing`) está desativado em `generate.cjs`.

Veja o [CONTRIBUTING.md](CONTRIBUTING.md) para preparar o ambiente e enviar mudanças.

## Suporte

- **Problemas no SDK:** abra uma [issue](https://github.com/tklsn/strateegia-sdk/issues).
- **Falhas de segurança:** siga o [SECURITY.md](SECURITY.md), sem abrir issue.
- **Dúvidas sobre a plataforma ou a API:** fale com o suporte do Strateegia em support@strateegia.digital.

## Licença

[MIT](LICENSE)
