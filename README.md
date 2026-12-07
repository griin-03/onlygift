# OnlyGift

Source snapshot of **OnlyGift**, a personalized digital-gift product built by **Le Thanh Tung**. The application combines a React customization flow with a Node.js backend for orders, accounts, wallet transactions and template rendering.

[Portfolio](https://tungledev.id.vn) · [GitHub](https://github.com/griin-03)

## Architecture

```mermaid
flowchart LR
    A[React / Vite storefront] --> B[Express API]
    B --> C[(MySQL / Prisma)]
    B --> D[Gift template rendering]
    E[Payment webhook] --> B
    B --> F[Optional email / image upload integrations]
```

| Area | Source |
| --- | --- |
| Customization, checkout and gift views | [src/pages](src/pages) |
| Auth and UI state | [src/context](src/context) |
| Orders, rendering, payment and admin endpoints | [server/index.js](server/index.js) |
| Login and wallet routes | [server/routes](server/routes) |
| Database models | [server/prisma/schema.prisma](server/prisma/schema.prisma) |
| Template source | [server/templates](server/templates) |

## Local setup

Use a separate local MySQL database and Node.js 20.19+ or 22.12+.

```sh
npm ci
npm --prefix server ci
cp .env.example .env
cp server/.env.example server/.env
```

Set a unique `JWT_SECRET` of at least 32 characters, a local `DATABASE_URL`, and any optional integrations you want to configure. For example, generate a secret with `openssl rand -hex 32`; do not commit the resulting value.

Create tables only in your own empty local database:

```sh
cd server
npx prisma generate
npx prisma db push
cd ..
npm run dev
```

The frontend uses port 5173 and the example backend uses port 5000. `npm run build` builds the storefront. Google login, email delivery and image hosting require your own credentials. Payment webhooks return 503 unless a webhook key is configured. Public QR images are placeholders and cannot receive a payment.

## Public snapshot

The frontend, backend, schema and editable template code are included. Original Git history, credentials, real orders, feedback, uploads, legal identity details, personal photos and music are excluded. Images in templates use a generic portfolio placeholder. Some template fonts, audio, 3D libraries and media must be supplied separately with appropriate rights; the storefront build does not validate every template at runtime.

This repository is a source portfolio release. It is not a production deployment package or a claim of an end-to-end payment/security audit. See [PUBLIC_RELEASE.md](PUBLIC_RELEASE.md) for changes made only to this snapshot.
