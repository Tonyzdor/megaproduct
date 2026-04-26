/**
 * Re-exports fixture seed functions split into per-project modules:
 *   - fixtures/dogfood.ts   (megaProduct MVP, ~110 reqs, withVersions)
 *   - fixtures/todo.ts      (Todo App MVP, ~100 reqs)
 *   - fixtures/ecommerce.ts (E-commerce Checkout, ~100 reqs)
 *
 * Helpers + types live in fixtures/helpers.ts. Per-project data in
 * fixtures/<project>.data.ts. Existing import paths (`./fixtures.js`)
 * remain valid.
 */
export { seedDogfoodProject, type DogfoodResult } from './fixtures/dogfood.js';
export { seedTodoProject } from './fixtures/todo.js';
export { seedEcommerceProject } from './fixtures/ecommerce.js';
