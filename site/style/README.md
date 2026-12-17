# Oriz Style

Static blog hub for fashion, beauty and smart shopping in India, served at `https://oriz.in/blog/style/`.

## Where this repo lives

- Repository: `chirag127/oriz-blog-style`.
- Checked out as a Git submodule at `hubs/oriz-blog-style/` in the blog umbrella `chirag127/oriz-guides`.
- `chirag127/oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/`, `guides/` and `kit/`).
- The hub builds on its own. Kit packages come from vendored tarballs in `vendor/`.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm check:files
pnpm preview
```

See `AGENTS.md` and `okf/index.md` for architecture, rules and editorial decisions.

## License

AGPL-3.0-or-later
