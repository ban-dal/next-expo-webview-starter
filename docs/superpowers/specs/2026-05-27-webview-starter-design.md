# WebView Starter Design

## Goal

Build a Turborepo starter pack where Next.js is the product app and Expo is a native capability host for WebView-only functionality such as camera, OCR, push, and BLE.

## Architecture

The starter uses call-site hybrid navigation. In Chrome and Safari, the Next.js App Router works as a normal web app. Inside the Expo WebView, `AppLink`, `useAppRouter`, or `appNavigate` can declare a native intent for the current navigation. That intent decides whether the target should use a new WebView, reuse the current WebView, and present as push or modal.

The bridge is a zod-schema-first RPC system. `packages/bridge-contract` is the source of truth for bridge keys, payloads, responses, capabilities, and errors. `packages/bridge-web` exposes a single typed `bridge.call(key, payload)` API plus capability checks and browser mocks. `packages/bridge-native` validates incoming WebView messages, executes registered native handlers, validates responses, and serializes errors.

## Package Layout

```txt
apps/web
  Next.js App Router app, product flows, CRUD demo, payment placeholder

apps/native
  Expo app, React Native WebView shell, React Navigation native-stack, native handlers

packages/bridge-contract
  zod schemas, inferred types, capability metadata, bridge error definitions

packages/bridge-web
  typed bridge client, WebView adapter, browser mock adapter, capability API

packages/bridge-native
  validated message receiver, handler registry, response serialization

packages/navigation-contract
  navigation intent types and URL normalization

packages/navigation-web
  Next.js/WebView aware AppLink, useAppRouter, and appNavigate helpers

packages/navigation-native
  URL helpers used by the native WebView host

packages/ui
  shared React UI components for starter examples
```

## Navigation Intent

Navigation is declared where the navigation happens:

```tsx
<NativeAwareLink
  href="/products_A/1"
  native={{ webview: "new", presentation: "push", webAppId: "commerce" }}
>
  Open
</NativeAwareLink>
```

Routes without `native` intent use plain Next.js routing in browsers and WebView. Routes with `native` intent ask the Expo shell to open the target through `webview.open`. The default for native entries is `webview: "new"` because it is the clearest native-stack mental model. Heavy flows can opt into `webview: "reuse"` explicitly. `webAppId` allows one native shell to host multiple web apps without a single global route registry.

## Bridge Contract

The public bridge API is unified around:

```ts
await bridge.call("camera.open", { quality: 0.8 });
await bridge.can("camera.open");
```

String keys remain type-safe through the zod registry. After choosing the key, TypeScript narrows the second argument and the returned promise type. Runtime validation protects both incoming payloads and outgoing results.

Starter contracts include:

- `system.ping`
- `camera.open`
- `ocr.scanText`
- `push.getToken`
- `ble.scan`
- `webview.open`
- `payment.start`

## Browser Behavior

In a normal browser, native-only features are unavailable unless a development mock adapter provides them. Product UI should use `bridge.can(key)` or equivalent state to decide whether to show, disable, or replace native-only actions.

## Error Reporting

Errors are normalized into bridge error codes:

- `NATIVE_UNAVAILABLE`
- `INVALID_PAYLOAD`
- `INVALID_RESPONSE`
- `HANDLER_NOT_FOUND`
- `HANDLER_FAILED`
- `TIMEOUT`

The web app includes an error reporting path that can capture web errors, bridge errors, and native handler failures in one shape.

## Starter Examples

The starter includes:

- CRUD demo for products
- Payment placeholder
- Camera, OCR, push, BLE mock contracts
- Deep link URL mapping
- Native route promotion examples
- Shared UI components from `packages/ui`
