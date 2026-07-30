<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Architecture & Directory Structure

```text
hr-care-platform/
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   │
│   │   ├── (public)/              # Public Website Route Group
│   │   │   ├── layout.tsx
│   │   │   ├── error.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── not-found.tsx
│   │   │   ├── page.tsx           # /
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx       # /pricing
│   │   │   ├── features/
│   │   │   │   └── page.tsx       # /features
│   │   │   ├── contact/
│   │   │   │   └── page.tsx       # /contact
│   │   │   ├── components/        # Organizational folder (no routes)
│   │   │   ├── modules/           # Organizational folder (no routes)
│   │   │   ├── api/               # Organizational folder (no routes)
│   │   │   └── types/             # Organizational folder (no routes)
│   │   │
│   │   ├── (admin)/               # Super Admin Portal Route Group
│   │   │   ├── layout.tsx
│   │   │   ├── error.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── not-found.tsx
│   │   │   ├── components/        # Organizational folder (no routes)
│   │   │   ├── modules/           # Organizational folder (no routes)
│   │   │   ├── api/               # Organizational folder (no routes)
│   │   │   ├── types/             # Organizational folder (no routes)
│   │   │   └── admin/
│   │   │       ├── page.tsx               # /admin
│   │   │       ├── tenants/page.tsx       # /admin/tenants
│   │   │       ├── subscriptions/page.tsx # /admin/subscriptions
│   │   │       ├── billing/page.tsx       # /admin/billing
│   │   │       ├── reports/page.tsx       # /admin/reports
│   │   │       └── settings/page.tsx      # /admin/settings
│   │   │
│   │   └── (tenant)/              # Tenant Admin Portal Route Group
│   │       ├── layout.tsx
│   │       ├── error.tsx
│   │       ├── loading.tsx
│   │       ├── not-found.tsx
│   │       ├── components/        # Organizational folder (no routes)
│   │       ├── modules/           # Organizational folder (no routes)
│   │       ├── api/               # Organizational folder (no routes)
│   │       ├── types/             # Organizational folder (no routes)
│   │       └── dashboard/
│   │           ├── page.tsx               # /dashboard
│   │           ├── staff/page.tsx         # /dashboard/staff
│   │           ├── clients/page.tsx       # /dashboard/clients
│   │           ├── scheduling/page.tsx    # /dashboard/scheduling
│   │           ├── incidents/page.tsx     # /dashboard/incidents
│   │           ├── medication/page.tsx    # /dashboard/medication
│   │           ├── communication/page.tsx # /dashboard/communication
│   │           ├── compliance/page.tsx    # /dashboard/compliance
│   │           ├── training/page.tsx      # /dashboard/training
│   │           ├── inventory/page.tsx     # /dashboard/inventory
│   │           ├── finance/page.tsx       # /dashboard/finance
│   │           └── settings/page.tsx      # /dashboard/settings
│   │
│   ├── components/
│   │   ├── ui/                    # Base UI components
│   │   └── shared/                # Global shared components
│   ├── lib/
│   │   ├── auth/                  # Global auth logic
│   │   ├── permissions/           # RBAC / permissions logic
│   │   ├── tenant/                # Tenant context resolution
│   │   ├── api/                   # API client utilities
│   │   └── utils/                 # General helpers & utilities
│   ├── hooks/                     # Shared React hooks
│   ├── providers/                 # Global React context providers
│   ├── store/                     # Global state management
│   ├── types/                     # Global TypeScript definitions
│   └── middleware.ts              # Next.js middleware
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

