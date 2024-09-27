# Documentação do SDK Strateegia

## Introdução

O SDK Strateegia é uma biblioteca que permite aos desenvolvedores interagir facilmente com a API do Strateegia em suas aplicações. Com este SDK, você pode integrar funcionalidades do Strateegia em seus projetos de forma rápida e eficiente.

## Instalação

Para instalar o SDK Strateegia, use o seguinte comando:

```
npm install @tklsn/strateegia-sdk
```

## Inicialização

Para começar a usar o SDK, você precisa inicializá-lo com suas credenciais:

```javascript
import { Users } from "@tklsn/strateegia-sdk";

const _users = new Users();

const basic = Buffer.from(`${email}:${password}`).toString("base64");

const { data } = await _users.v1.signIn(
  {
    keepConnected: true,
  },
  {
    headers: {
      "Content-Type": "application/json",
      authorization: `Basic ${basic}`,
    },
  }
);

const { access_token, refresh_token } = data;
```

## Funcionalidades Principais

### Projetos

#### Listar Projetos

```javascript
const projects = await sdk.projects.list();
```

#### Obter Detalhes de um Projeto

```javascript
const projectId = "id_do_projeto";
const projectDetails = await sdk.projects.get(projectId);
```

### Mapas

#### Listar Mapas de um Projeto

```javascript
const projectId = "id_do_projeto";
const maps = await sdk.maps.list(projectId);
```

#### Obter Detalhes de um Mapa

```javascript
const mapId = "id_do_mapa";
const mapDetails = await sdk.maps.get(mapId);
```

### Usuários

#### Obter Informações do Usuário Atual

```javascript
const currentUser = await sdk.users.getCurrentUser();
```

## Tratamento de Erros

O SDK usa exceções para lidar com erros. Sempre envolva suas chamadas em blocos try-catch:

```javascript
try {
  const projects = await sdk.projects.list();
} catch (error) {
  console.error("Erro ao listar projetos:", error.message);
}
```

## Exemplos

### Exemplo: Listar todos os mapas de todos os projetos

```javascript
async function listAllMaps() {
  try {
    const projects = await sdk.projects.list();
    for (const project of projects) {
      console.log(`Mapas do projeto ${project.name}:`);
      const maps = await sdk.maps.list(project.id);
      maps.forEach((map) => console.log(`- ${map.name}`));
    }
  } catch (error) {
    console.error("Erro ao listar mapas:", error.message);
  }
}

listAllMaps();
```

## Recursos Adicionais

- [Documentação completa da API](https://api.strateegia.com/docs)
- [Guia de Início Rápido](https://docs.strateegia.com/quickstart)
- [Fórum da Comunidade](https://community.strateegia.com)

## Suporte

Se você encontrar problemas ou tiver dúvidas, por favor, abra uma issue em nosso [repositório GitHub](https://github.com/strateegia/sdk/issues) ou entre em contato com nosso suporte em support@strateegia.com.
