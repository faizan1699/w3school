# Security Policy

## Reporting a vulnerability

Please do **not** open a public issue for a security problem. Report it privately
to **faizanrasheed169@gmail.com** with:

- A short description of the issue and its impact.
- The affected page, API route, or file.
- Steps to reproduce, including any request payloads or browser details.
- Whether any real learner, certificate, or database data may be exposed.

You will receive an acknowledgement as soon as possible. Please allow time to
investigate and deploy a fix before publishing details.

## Supported versions

This project is maintained on the `main` branch. Security fixes are applied there
and integrated from `staging` before release. Older forks and deployments are not
supported unless they contain the relevant fixes.

## Secrets and environment files

- Never commit `.env`, `.env.local`, connection strings, tokens, or API keys.
- Only `.env.example` is tracked, and it must contain placeholders only.
- If a secret is exposed, rotate it immediately, then remove it from the working
  tree and Git history. Deleting the file in a later commit is not enough.
- MongoDB credentials should be scoped to the smallest database and role that
  the application needs.

## Application security notes

- Quiz results and certificates are linked to a random browser-generated
  learner ID. That ID is an identifier, not an authentication credential.
- Certificate verification is intentionally public and displays the learner
  name, course, score, and issue date entered by the learner.
- The JavaScript playground runs in a Web Worker with best-effort network
  blocking. It is not a hardened multi-tenant sandbox; do not run untrusted
  server-side code through it.
- API routes use best-effort per-instance rate limiting. A production deployment
  with multiple instances should add a shared rate-limit store.
