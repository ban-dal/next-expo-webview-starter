# Next + Expo WebView Starter

This starter is a Turborepo monorepo for building a Next.js web app that also runs inside an Expo WebView shell.

## Apps

- `apps/web`: Next.js App Router product app. CRUD, payment placeholder, and native feature calls live here.
- `apps/native`: Expo app. It hosts WebViews, React Navigation native-stack transitions, deep links, and native bridge handlers.

## Packages

- `@starter/bridge-contract`: zod source of truth for bridge keys, payloads, responses, capabilities, and errors.
- `@starter/bridge-web`: typed `bridge.call(key, payload)` client for browser, mock, and WebView environments.
- `@starter/bridge-native`: validated bridge server for Expo WebView messages.
- `@starter/navigation-contract`: navigation intent types for `webview`, `presentation`, and multi-web app ids.
- `@starter/navigation-web`: `AppLink`, `useAppRouter`, and `appNavigate` helpers for WebView-aware navigation.
- `@starter/navigation-native`: URL helpers for the native shell.
- `@starter/ui`: shared React UI components.

## Navigation Model

Chrome and Safari use normal Next.js navigation. Inside the Expo WebView, each `AppLink` or router call can declare a native intent.

```tsx
<NativeAwareLink
  href="/products_A/1"
  native={{
    webview: "new",
    presentation: "push",
    title: "Product",
    webAppId: "commerce",
  }}
>
  Open
</NativeAwareLink>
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

## Bridge Model

Use one public API:

```ts
await bridge.call("camera.open", { quality: 0.8 });
```

The key narrows the payload and return type. zod validates messages at runtime on both sides of the WebView boundary.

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
