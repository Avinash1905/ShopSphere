# Contributing to ShopSphere

Thank you for contributing to ShopSphere!

## Local Setup

1. Ensure Node.js >= 18 and npm >= 9 are installed.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Verify build and tests:
   ```bash
   npm run build
   npm test
   ```

## Branch & Pull Request Workflow

1. Create a descriptive branch from `main` (e.g. `feat/...`, `fix/...`, `test/...`, `docs/...`).
2. Keep changes focused and add/update Vitest tests under `src/tests/` or `tests/`.
3. Ensure `npm run build` and `npm test` pass before opening a pull request.
