# Security Policy

## Reporting a Vulnerability

Please do not disclose security vulnerabilities in public issues.

If you discover a security issue in ShopSphere (authentication, authorization,
payment validation, input sanitization, or dependency vulnerabilities), report it
privately to the repository maintainers with:

- A clear description of the vulnerability and affected files
- Steps to reproduce or proof-of-concept
- Potential impact and suggested remediation

## Secure Development Practices

- Never commit `.env` files, API tokens, or credentials; use `env.template`.
- Validate all external inputs with Zod schemas under `src/schemas/` and `packages/validation/`.
- Keep dependencies audited via `npm audit`.
