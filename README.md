# Advent of Code 2026

TypeScript setup for Advent of Code 2026, organized with one folder per day under `src/`.

## Structure

```text
src/
  lib/
    io.ts        # Helpers to read input.txt / example.txt from src/ or dist/
  day01/
    index.ts     # Day 1 entry point
    input.txt    # Puzzle input
scripts/
  run.mjs        # Build & run (or --dev with tsx)
  new-day.mjs    # Optional helper to scaffold a new day folder
```

## Commands

- **Build & run a day** (compiles with `tsc` to `dist/` and runs with `node`):
  ```bash
  npm run run -- 1
  ```
  Pass an optional input filename as a second argument (e.g. `example.txt`):
  ```bash
  npm run run -- 1 example.txt
  ```

- **Run directly with `tsx`** (no build step):
  ```bash
  npm run dev -- 1
  ```

- **Build all days**:
  ```bash
  npm run build
  ```

- **Type-check without emitting**:
  ```bash
  npm run typecheck
  ```

- **Create a new day folder** (or create `src/dayXX/index.ts` manually):
  ```bash
  npm run new -- 2
  ```
