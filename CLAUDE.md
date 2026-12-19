# HabitsDaily

**Product:** HabitsDaily: helps busy people remember to drink enough water and tick off the medicines they have taken today.

This is a learning project. It never stores real patient data (fake data only) and it does not diagnose, calculate doses or give medical advice.

## Stack

React 19 + Vite + TypeScript (strict), Tailwind CSS, React Router, ESLint, Prettier, Vitest + React Testing Library.

## Commands

- `npm run dev`: start the app at http://localhost:5173
- `npm run lint`: ESLint
- `npm run typecheck`: TypeScript check (no output files)
- `npm test`: run the tests once (Vitest)
- `npm run build`: production build into `dist/`
- `npm run format`: format with Prettier

## Rules

- Work in small steps: Explore, Plan, Code, Verify, Commit.
- Never read or commit `.env` files or any secrets.
- Validate every API input with Zod, and only return the signed-in user's rows.
- Never build SQL from strings; use parameterised queries.
- Add or update tests for every change. Run lint, typecheck, test and build before saying "done".
- Tell the user before adding any package.
- Accessible UI: semantic HTML, labels on inputs, keyboard friendly, good colour contrast.
- Every page shows: "For education only. Not medical advice. In an emergency, call your local emergency number."

## Git rules

- Branches: `main` = production, `test` = staging, `dev` = integration.
- Never commit or push directly to `main`, `test` or `dev`. Work on `feature/<short-name>` made from `dev`, then open a pull request into `dev`.
- Run `git branch --show-current` before every commit.
- Use conventional commit messages (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
- Never `git push --force` and never `git reset --hard`.
