# Public release scope

Prepared on 7 December 2026 from the local OnlyGift application. A new Git history is used to avoid carrying old secrets and customer data into the public repository. The original repositories and deployments are not modified.

Included: storefront source, Express backend, Prisma schema, Vite/Vercel configuration, dependency lockfiles, editable template source and portfolio-safe branding.

Excluded: real environment files, admin/account setup scripts, customer uploads and exports, generated/obfuscated template builds, identity/legal PDFs, photos, audio/video files and bundled third-party runtime libraries whose distribution is outside this snapshot's scope.

Public-only adaptations:

- Real bank/QR recipient and private identity/contact fields are removed.
- Personal images are replaced with a generic SVG; template references use those placeholders.
- Deployed backend/gift URL fallbacks are replaced with local development addresses.
- Shared fallback JWT signing secrets are removed; the backend requires a unique configured key.
- The payment webhook fails closed when its key is absent.
- Developer bypass literals and embedded analytics identifiers are removed from templates.
- Storefront background images use the portfolio placeholder, and its default API port matches the example backend.
- The frontend lockfile includes the missing WASM support dependencies required by npm 10 / the Linux CI runner; application dependency declarations are unchanged.

No production database was read or changed during preparation. No original deployment, remote or repository visibility was changed.
