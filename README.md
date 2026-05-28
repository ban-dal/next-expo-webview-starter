# Next + Expo WebView Starter

This starter is a Turborepo monorepo for building a Next.js web app that also runs inside an Expo WebView shell.

## Apps

- `apps/web`: Next.js App Router product app. CRUD, payment placeholder, and native feature calls live here.
- `apps/native`: Expo app. It hosts WebViews, React Navigation native-stack transitions, deep links, and native bridge handlers.

## Packages

- `@starter/webview-bridge`: capability-first bridge package for schemas, web clients, native handlers, browser mocks, and WebView-aware navigation.
- `@starter/ui`: shared React UI components.

## Bridge Capability Model

Every feature that crosses the WebView boundary is a bridge capability. Navigation is one of those capabilities: it uses the `webview.open` bridge key and lives next to its schema, web helpers, native helpers, and browser fallback in `packages/webview-bridge/src/capabilities/navigation`.

Use low-level bridge calls when you want direct access to a key:

```ts
await bridge.call("camera.open", { quality: 0.8 });
```

Use capability helpers when you want the feature API:

```ts
import { camera } from "@starter/webview-bridge/camera/web";
import { navigation } from "@starter/webview-bridge/navigation/web";

await camera.open({ quality: 0.8 });
await navigation.push("/products_A/1", {
  title: "Product",
  webAppId: "commerce",
});
```

The schema registry is explicitly composed in `packages/webview-bridge/src/schema.ts` from capability schemas. A new feature should mostly fit inside:

```txt
packages/webview-bridge/src/capabilities/{feature}/
  schema.ts
  web.ts
  native.ts
  mock.ts
  index.ts
```

## Navigation Capability

Chrome and Safari use normal Next.js navigation. Inside the Expo WebView, each `AppLink` or router call can declare a native intent that becomes a `webview.open` bridge call.

```tsx
import { AppLink } from "@starter/webview-bridge/navigation/web";

<AppLink
  href="/products_A/1"
  native={{
    webview: "new",
    presentation: "push",
    title: "Product",
    webAppId: "commerce",
  }}
>
  Open
</AppLink>
```

Programmatic navigation uses the same model:

```ts
await router.push("/products_A/1", {
  native: {
    webview: "new",
    presentation: "push",
    webAppId: "commerce",
  },
});
```

This avoids a central route registry that grows with every web page. Multiple web apps can share one native shell by passing `webAppId` through the bridge.

The bridge key narrows the payload and return type. zod validates messages at runtime on both sides of the WebView boundary.

## Scripts

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm dev:web
pnpm dev:native
```

When using Expo Go on a physical Android device, the WebView cannot reach `localhost` on your development machine. The native app derives the Metro host and opens `http://<your-computer-lan-ip>:3000` by default. Override it when needed:

```bash
EXPO_PUBLIC_WEB_BASE_URL=http://192.168.0.10:3000 pnpm dev:native
```
