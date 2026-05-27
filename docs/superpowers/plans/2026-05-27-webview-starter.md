# WebView Starter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a working Turborepo starter for a Next.js web app hosted in an Expo WebView shell with typed bridge contracts, hybrid navigation policy, and shared UI.

**Architecture:** Next.js remains a first-class browser app. Expo hosts WebView screens, native capabilities, and optional native-stack route promotion. Shared packages own contracts, bridge runtime, navigation intent helpers, and UI primitives.

**Tech Stack:** Turborepo, pnpm workspaces, TypeScript, Next.js App Router, Expo, React Native WebView, React Navigation, zod, Vitest.

---

### Task 1: Workspace Scaffold

**Files:**

- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `turbo.json`
- Create: `tsconfig.base.json`
- Create: `.gitignore`
- Create: `README.md`

- [ ] Add root workspace configuration with scripts for build, test, lint, typecheck, web dev, and native dev.
- [ ] Add shared TypeScript config with strict settings and path aliases.
- [ ] Add README documenting the architecture, scripts, navigation model, and bridge model.

### Task 2: Bridge Contract

**Files:**

- Create: `packages/bridge-contract/package.json`
- Create: `packages/bridge-contract/tsconfig.json`
- Create: `packages/bridge-contract/src/index.ts`
- Create: `packages/bridge-contract/src/errors.ts`
- Create: `packages/bridge-contract/src/schema.ts`
- Create: `packages/bridge-contract/src/messages.ts`
- Create: `packages/bridge-contract/src/capabilities.ts`
- Create: `packages/bridge-contract/src/schema.test.ts`

- [ ] Write tests proving key-based input and response validation.
- [ ] Implement zod schemas and inferred TypeScript types.
- [ ] Implement bridge request/response message schemas.
- [ ] Implement bridge error normalization helpers.

### Task 3: Bridge Web Runtime

**Files:**

- Create: `packages/bridge-web/package.json`
- Create: `packages/bridge-web/tsconfig.json`
- Create: `packages/bridge-web/src/index.ts`
- Create: `packages/bridge-web/src/client.ts`
- Create: `packages/bridge-web/src/adapters.ts`
- Create: `packages/bridge-web/src/client.test.ts`

- [ ] Write tests for successful calls, unavailable native features, mock adapter calls, and timeout behavior.
- [ ] Implement `createBridgeClient`, `bridge.call`, and `bridge.can`.
- [ ] Implement WebView and mock adapters.

### Task 4: Bridge Native Runtime

**Files:**

- Create: `packages/bridge-native/package.json`
- Create: `packages/bridge-native/tsconfig.json`
- Create: `packages/bridge-native/src/index.ts`
- Create: `packages/bridge-native/src/server.ts`
- Create: `packages/bridge-native/src/server.test.ts`

- [ ] Write tests for payload validation, handler dispatch, response validation, and missing handler errors.
- [ ] Implement `createBridgeServer` with handler registry.

### Task 5: Navigation Packages

**Files:**

- Create: `packages/navigation-contract/package.json`
- Create: `packages/navigation-contract/tsconfig.json`
- Create: `packages/navigation-contract/src/index.ts`
- Create: `packages/navigation-contract/src/policy.ts`
- Create: `packages/navigation-contract/src/policy.test.ts`
- Create: `packages/navigation-web/package.json`
- Create: `packages/navigation-web/tsconfig.json`
- Create: `packages/navigation-web/src/index.ts`
- Create: `packages/navigation-web/src/app-navigate.ts`
- Create: `packages/navigation-native/package.json`
- Create: `packages/navigation-native/tsconfig.json`
- Create: `packages/navigation-native/src/index.ts`

- [ ] Write tests for root surfaces, native-stack route matching, new WebView mode, and reuse mode.
- [ ] Implement route policy matcher.
- [ ] Implement web `appNavigate` that uses native bridge when available and falls back to Next router.
- [ ] Implement native URL helpers.

### Task 6: Shared UI

**Files:**

- Create: `packages/ui/package.json`
- Create: `packages/ui/tsconfig.json`
- Create: `packages/ui/src/index.ts`
- Create: `packages/ui/src/button.tsx`
- Create: `packages/ui/src/card.tsx`
- Create: `packages/ui/src/status-pill.tsx`
- Create: `packages/ui/src/styles.css`

- [ ] Implement reusable Button, Card, and StatusPill components.
- [ ] Use restrained operational styling suitable for a starter app.

### Task 7: Next.js Web App

**Files:**

- Create: `apps/web/package.json`
- Create: `apps/web/next.config.mjs`
- Create: `apps/web/tsconfig.json`
- Create: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/app/page.tsx`
- Create: `apps/web/src/app/home/page.tsx`
- Create: `apps/web/src/app/products_A/page.tsx`
- Create: `apps/web/src/app/products_A/[id]/page.tsx`
- Create: `apps/web/src/app/products_A/[id]/order/page.tsx`
- Create: `apps/web/src/app/orders/page.tsx`
- Create: `apps/web/src/app/settings/page.tsx`
- Create: `apps/web/src/app/globals.css`
- Create: `apps/web/src/features/products/data.ts`
- Create: `apps/web/src/features/products/product-list.tsx`
- Create: `apps/web/src/features/native/native-actions.tsx`
- Create: `apps/web/src/lib/bridge.ts`
- Create: `apps/web/src/lib/error-reporting.ts`
- Create: `apps/web/src/lib/navigation.ts`

- [ ] Implement product CRUD demo UI.
- [ ] Implement native feature actions using `bridge.call`.
- [ ] Implement payment placeholder and error reporting demo.
- [ ] Use shared UI components from `packages/ui`.

### Task 8: Expo Native App

**Files:**

- Create: `apps/native/package.json`
- Create: `apps/native/app.json`
- Create: `apps/native/tsconfig.json`
- Create: `apps/native/App.tsx`
- Create: `apps/native/src/bridge/handlers.ts`
- Create: `apps/native/src/navigation/linking.ts`
- Create: `apps/native/src/screens/root-webview-screen.tsx`
- Create: `apps/native/src/screens/stack-webview-screen.tsx`
- Create: `apps/native/src/webview/create-webview-source.ts`

- [ ] Implement React Navigation native-stack shell.
- [ ] Implement WebView host screens.
- [ ] Wire bridge server handlers for mock native capabilities.
- [ ] Wire deep link URL mapping.

### Task 9: Verify

**Files:**

- Modify any files needed to satisfy tests, typecheck, and build.

- [ ] Run package tests.
- [ ] Run TypeScript checks.
- [ ] Run available builds.
- [ ] Document any command that cannot run due to missing dependencies or network restrictions.
