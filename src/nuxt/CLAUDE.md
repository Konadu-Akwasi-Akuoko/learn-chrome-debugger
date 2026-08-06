# PokéDebug Project Rules

## API Calls

- Use `useFetch` for all GET requests (data fetching)
- Use `$fetch` for all non-GET requests (POST, PUT, DELETE)
- Group related API calls in the `services/` folder
- Export each function individually for tree-shaking
- Services should handle request/response transformation
- Composables consume services and manage reactive state

## File Organization

```
services/     - API call functions (useFetch for GET, $fetch for mutations)
composables/  - Reactive state and business logic (consume services)
components/   - UI components (no direct API calls)
types/        - TypeScript type definitions
data/         - Static data, curriculum structure, db.json
server/api/   - Nuxt server routes (proxy external APIs)
```

## Component Guidelines

- Components should NOT make direct API calls
- Use composables or services passed as props
- Keep components focused on presentation
- Use `defineProps` with TypeScript for prop typing
- Use `defineEmits` for component events

## Naming Conventions

- Services: `fetchPokemon`, `createTeam`, `deleteFavorite` (verb + noun)
- Composables: `useTeam`, `useFavorites`, `useBugToggle` (use + noun)
- Components: PascalCase matching file name
- Types: PascalCase, singular nouns (`Pokemon`, `Team`, `Exercise`)

## Bug Toggle System

For exercise components, use the `useBugToggle` composable:
```typescript
const { isBugEnabled, toggleBug } = useBugToggle('part-1-lesson-1');
```

Bug definitions live in `data/bugs/` organized by part.

## PokeAPI Proxy

All PokeAPI calls go through server routes:
- `/api/pokemon/:id` - Get single Pokemon
- `/api/pokemon` - List Pokemon with pagination
- `/api/pokemon/types/:type` - Get Pokemon by type

This allows adding deliberate bugs and controlling responses for exercises.

## JSON Server (Port 3001)

Local CRUD operations for:
- Teams: `POST/GET/PUT/DELETE /api/teams`
- Favorites: `POST/GET/DELETE /api/favorites`

## Curriculum Structure

Each part has:
- `index.vue` - Part overview page
- Multiple `[lesson].vue` files with Theory/Demo/Exercise tabs
- Bug definitions in `data/bugs/part-{n}.ts`
