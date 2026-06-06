# Frontend testing (vitest branch)

This branch uses **Vitest** through Angular's built-in test runner.

## Run tests

```bash
cd frontend
npm test
```

## What we test

`ColumnContainer` is the drop zone when you reorder columns on the board.

The spec mocks the `Tasks` service so the test stays small:

1. **creates the component** — Angular can build it
2. **drop with a column id** — calls `updateColumn(name, position, columnId)`
3. **drop without a column id** — does nothing (guards the `1111`/empty id bug)

## File to read first

`src/app/components/column-container/column-container.spec.ts`
