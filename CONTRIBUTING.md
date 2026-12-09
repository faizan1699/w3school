# Contributing

Thanks for improving the W3Schools Learning Platform. Please keep changes small,
reviewable, and focused on one feature or fix.

## Branch workflow

1. Create a feature branch from `staging`:

   ```bash
   git checkout staging
   git pull --ff-only origin staging
   git checkout -b feature/short-name
   ```

2. Make the change and run the checks:

   ```bash
   npm run typecheck
   npm run build
   npm audit --omit=dev
   ```

3. Commit with a clear prefix such as `feat:`, `fix:`, `security:`, `docs:`,
   `perf:`, `a11y:`, or `ci:`.

4. Merge the feature branch into `staging`, then merge `staging` into `main`
   after the integrated build passes.

## Security rules

- Never commit `.env`, `.env.local`, database connection strings, tokens, or
  private keys.
- Only `.env.example` is tracked, and it must contain placeholders only.
- Rotate any credential that was exposed. Removing it in a later commit is not
  enough; the history also needs to be cleaned.
- Do not add `NEXT_PUBLIC_` to secrets that should stay server-side.
- Keep external links marked with `rel="noopener noreferrer"` when they open a
  new tab.
- Do not weaken CSP, rate limits, or API validation without documenting why.

## Code style

- Use the existing App Router, TypeScript, Tailwind, and component patterns.
- Keep server-side validation authoritative; client-side checks are only UX.
- Prefer accessible native elements and preserve keyboard navigation.
- Update `README.md` when setup, scripts, or architecture changes.

## Author attribution

Keep the author credit, GitHub link, email, and license notices in the source,
README, footer, and `NOTICE` file. See `LICENSE` and `NOTICE`.
