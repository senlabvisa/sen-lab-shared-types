# @senlabvisa/shared-types

Types TypeScript (DTOs, enums) partagés entre les microservices NestJS et le front Next.js de Sen Lab Visa.

## Installation

Le package est publié sur GitHub Packages (scope `@senlabvisa`). Assurer `.npmrc` local ou global :

```
@senlabvisa:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Puis :

```bash
pnpm add @senlabvisa/shared-types
```

## Usage

```ts
import { ROLE, type LoginDto, type UserDto } from '@senlabvisa/shared-types';

const login: LoginDto = { identifier: 'lycee-limamou/admin', password: '...' };
```

## Convention semver

- **patch** : ajout d'un champ optionnel, correction de typo.
- **minor** : ajout d'un nouveau DTO ou enum.
- **major** : breaking change (renommage, suppression, changement de type).

## Publish

Push un tag `vX.Y.Z` — le workflow `publish.yml` s'en charge.

```bash
pnpm version patch  # ou minor, major
git push && git push --tags
```
