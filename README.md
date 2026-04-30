# sen-lab-shared-types

> 📦 **DTOs, enums et types TypeScript partagés** entre les microservices NestJS et le front Next.js de Sen Lab Visa.

**Sen Lab Visa** est une plateforme de laboratoires virtuels STEM (Maths, Physique-Chimie, SVT) pour les élèves du Sénégal — pour démocratiser l'accès à l'expérimentation scientifique sans matériel physique.

---

## Rôle dans l'architecture

Ce paquet est consommé par les **10 autres repos** de l'organisation via :

```json
"@senlabvisa/shared-types": "file:../sen-lab-shared-types"
```

Il garantit la cohérence des contrats d'interface :

| Repo | Types utilisés |
|---|---|
| [`sen-lab-auth-service`](https://github.com/senlabvisa/sen-lab-auth-service) | `LoginDto`, `AuthTokensDto` |
| [`sen-lab-users-service`](https://github.com/senlabvisa/sen-lab-users-service) | `UserDto`, `CreateUserDto`, `Role` |
| [`sen-lab-schools-service`](https://github.com/senlabvisa/sen-lab-schools-service) | `SchoolDto` |
| [`sen-lab-classes-service`](https://github.com/senlabvisa/sen-lab-classes-service) | `ClassDto`, `AssignmentDto`, `ClassStudentDto` |
| [`sen-lab-simulations-service`](https://github.com/senlabvisa/sen-lab-simulations-service) | `SimulationDto`, `RubricTemplate`, `RubricCriterion` |
| [`sen-lab-attempts-service`](https://github.com/senlabvisa/sen-lab-attempts-service) | `AttemptDto`, `RubricEvaluation`, `AttemptStatus` |
| [`sen-lab-analytics-service`](https://github.com/senlabvisa/sen-lab-analytics-service) | `UserStatsDto`, `ClassOverviewDto` |
| [`sen-lab-gateway`](https://github.com/senlabvisa/sen-lab-gateway) | tous les DTOs (proxy HTTP) |
| [`sen-lab-web`](https://github.com/senlabvisa/sen-lab-web) | tous les DTOs (typage côté client) |

---

## Commandes

```bash
pnpm install        # installe deps
pnpm build          # tsc → dist/
pnpm test           # vitest
pnpm lint           # eslint
```

## Structure

```
src/
├── dto/             # DTOs métier
│   ├── auth/        # LoginDto, AuthTokensDto
│   ├── user/        # UserDto, CreateUserDto, BulkImport*
│   ├── school/      # SchoolDto
│   ├── class/       # ClassDto, AssignmentDto, ClassStudentDto
│   ├── simulation/  # SimulationDto, RubricTemplate
│   └── attempt/     # AttemptDto, RubricEvaluation
├── enums/
│   ├── role.enum.ts        # sysadmin | admin | teacher | student
│   ├── subject.enum.ts     # Maths | Physique-Chimie | SVT
│   └── attempt-status.enum.ts
└── index.ts         # exports publics
```

## Stack

- **TypeScript 5.4** (strict mode)
- **Vitest** pour les tests de smoke
- **ESLint** pour la qualité
- Pas de runtime — pure types compilés en `dist/`

---

## Lien parent

🔗 [`sen-lab-infra`](https://github.com/senlabvisa/sen-lab-infra) — orchestration Docker complète de la stack
