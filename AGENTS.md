<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project Architecture & Directory Structure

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
│   │   │       ├── roles/page.tsx         # /admin/roles
│   │   │       ├── compliance/page.tsx    # /admin/compliance
│   │   │       ├── support/page.tsx       # /admin/support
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
│   │           ├── residences/page.tsx    # /dashboard/residences
│   │           ├── staff/page.tsx         # /dashboard/staff
│   │           ├── clients/page.tsx       # /dashboard/clients
│   │           ├── scheduling/page.tsx    # /dashboard/scheduling
│   │           ├── attendance/page.tsx    # /dashboard/attendance
│   │           ├── daily-logs/page.tsx    # /dashboard/daily-logs
│   │           ├── incidents/page.tsx     # /dashboard/incidents
│   │           ├── medication/page.tsx    # /dashboard/medication
│   │           ├── communication/page.tsx # /dashboard/communication
│   │           ├── compliance/page.tsx    # /dashboard/compliance
│   │           ├── tasks/page.tsx         # /dashboard/tasks
│   │           ├── daily-activity/page.tsx # /dashboard/daily-activity
│   │           ├── training/page.tsx      # /dashboard/training
│   │           ├── training/[trainingId]/page.tsx # /dashboard/training/:id (Overview/Content/Quiz/Assignments/Completions/Certificates/History tabs)
│   │           ├── inventory/page.tsx     # /dashboard/inventory
│   │           ├── users/page.tsx         # /dashboard/users
│   │           ├── reports/page.tsx       # /dashboard/reports
│   │           ├── documents/page.tsx     # /dashboard/documents
│   │           ├── appointments/page.tsx  # /dashboard/appointments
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

## Working Guidelines

1. **Any UI change must include responsiveness and dark mode colors.** If a task adds or modifies UI, implement it responsively (down to a 360px viewport minimum) and with dark mode colors as part of that same change — don't treat responsiveness or dark mode colors as a separate follow-up tasks unless explicitly requested.
2. **New UI should ship with basic animation.** When creating new UI (sections, components, menus, etc.), include tasteful, minimal motion by default — e.g. hover/transition states, enter/exit transitions for things like dropdowns or mobile menus. Keep it subtle; don't over-animate.
3. **Stay in scope.** Do not change anything outside the context of the assigned task. If a fix requires touching a shared component, prefer the narrowest change that doesn't alter behavior for other callers (e.g. add a prop/variant rather than editing a shared default that other pages rely on).
4. **Admin/tenant panel Figma files are desktop-only.** The Figma designs for the `(admin)` and `(tenant)` route groups only cover the desktop viewport — there is no mobile/tablet design to follow. The desktop (`lg:`) layout must match Figma exactly and must never be altered to accommodate smaller screens. Responsiveness below `lg:` (down to 360px, per guideline 1) should be designed reasonably by you — common patterns are a collapsible/drawer sidebar, stacked cards instead of tables, etc. — without changing what desktop looks like.
5. **No screenshot verification unless asked.** After a UI change, run `tsc`/type-check (and lint) to confirm correctness. Do not spin up Playwright or take screenshots to visually verify the result — the user reviews the UI themselves. Only take screenshots if explicitly requested.
