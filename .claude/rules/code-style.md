---
paths:
  - src/**
---

# Code style

- Prettier formats on save from the repo's `.prettierrc`: double quotes (JSX too), no
  semicolons, 120 columns. VS Code's `prettier.*` settings don't apply while a config file
  exists, so every option belongs in `.prettierrc`. `npx prettier --write <path>` formats a
  file as a save would.
- `prettier-plugin-tailwindcss` sorts the classes in `className`, `@apply` and calls to the
  `tailwindFunctions` (`cn()`, `clsx()`, `cva()`) against `globals.css` (`tailwindStylesheet`).
- Files Prettier hasn't formatted with this config yet keep an older style: single quotes,
  hand-ordered imports. In those, match the file. The author's next save converts the whole
  file, so its diff mixes reformatting with the real change.
- Import types with `import type`, or inline `type` in a mixed import. VS Code's auto-import
  leaves it out, so many files still lack it.
- Name a props type with `interface`, not `type` (`PlanComparisonTableProps`). Older files
  still use `type`.
- Prettier sorts imports (`@trivago/prettier-plugin-sort-imports`, `importOrder` in
  `.prettierrc`): `react`, `next/*`, other packages, `@/`, `../`, then `./`, with no blank
  lines between the groups and the specifiers sorted. An `import type` sorts with its source.
  Side-effect imports (`server-only`, `./globals.css`) stay where they are
  (`importOrderSideEffects: false`). Don't order imports by hand; a save does it.
- A file holding code for several features splits it with a full-width banner comment,
  `//////// Detail Movie ////////` (`src/lib/to-movies.ts`, `src/types/convert-movie.ts`).
- Import `cn` from `@/lib/utils`, not from the `cn` package that auto-import also offers: ours
  registers the px text sizes and section gaps (`styling.md`).
- Put a blank line between sibling JSX elements (not inline ones within text), as `SiteHeader`
  and `SiteFooter` do. Many older components don't yet.
- Use `<Fragment>` from `react` (auto-import may pick `react/jsx-runtime`), not `<>`. Older
  files still use `<>`; convert a file's fragments when you edit it.
