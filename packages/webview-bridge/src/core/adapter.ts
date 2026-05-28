import {
  bridgeResponseMessageSchema,
  BridgeError,
  getBridgeCapability,
  getDefaultBrowserCapabilities,
  parseBridgeInput,
  parseBridgeOutput,
  type BridgeInput,
  type BridgeKey,
  type BridgeOutput,
  type CapabilityMap,
} from "../schema";
import { defaultMockBridgeHandlers } from "../mock";

export interface BridgeAdapter {
  can(key: BridgeKey): Promise<boolean>;
  call<TKey extends BridgeKey>(key: TKey, payload: BridgeInput<TKey>): Promise<BridgeOutput<TKey>>;
}

export type MockBridgeHandlers = {
  [TKey in BridgeKey]?: (
    payload: BridgeInput<TKey>,
  ) => Promise<BridgeOutput<TKey>> | BridgeOutput<TKey>;
};

export function createMockBridgeAdapter(
  handlers: MockBridgeHandlers,
  capabilities: CapabilityMap = getDefaultBrowserCapabilities(),
): BridgeAdapter {
  const mergedHandlers: MockBridgeHandlers = {
    ...defaultMockBridgeHandlers,
    ...handlers,
  };

  return {
    async can(key) {
      if (mergedHandlers[key]) {
        return true;
      }

      return capabilities[getBridgeCapability(key)] !== "unavailable";
    },
    async call(key, payload) {
      const handler = mergedHandlers[key];
      if (!handler) {
        throw new BridgeError({
          code: "NATIVE_UNAVAILABLE",
          key,
          message: `No mock or native handler is available for ${key}.`,
        });
      }

      const parsedInput = parseBridgeInput(key, payload);
      const result = await handler(parsedInput as never);
      return parseBridgeOutput(key, result);
    },
  };
}

export function createWebViewBridgeAdapter(timeoutMs = 10000): BridgeAdapter {
  return {
    async can() {
      return typeof window !== "undefined" && Boolean(window.ReactNativeWebView);
    },
    async call(key, payload) {
      if (typeof window === "undefined" || !window.ReactNativeWebView) {
        throw new BridgeError({
          code: "NATIVE_UNAVAILABLE",
          key,
          message: "ReactNativeWebView is not available in this environment.",
        });
      }

      const reactNativeWebView = window.ReactNativeWebView;
      const id = `bridge_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const parsedInput = parseBridgeInput(key, payload);

      return new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => {
          removeMessageListeners(onMessage);
          reject(
            new BridgeError({
              code: "TIMEOUT",
              key,
              message: `Bridge call timed out for ${key}.`,
            }),
          );
        }, timeoutMs);

        function onMessage(event: MessageEvent) {
          let response: unknown;
          try {
            response = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
          } catch {
            return;
          }

          const parsedResponse = bridgeResponseMessageSchema.safeParse(response);
          if (
            !parsedResponse.success ||
            parsedResponse.data.type !== "bridge.response" ||
            parsedResponse.data.id !== id
          ) {
            return;
          }

          const bridgeResponse = parsedResponse.data;
          window.clearTimeout(timer);
          removeMessageListeners(onMessage);

          if (!bridgeResponse.ok) {
            reject(new BridgeError(bridgeResponse.error));
            return;
          }

          try {
            resolve(parseBridgeOutput(key, bridgeResponse.payload));
          } catch (error) {
            reject(
              new BridgeError({
                code: "INVALID_RESPONSE",
                key,
                message: error instanceof Error ? error.message : "Invalid bridge response.",
              }),
            );
          }
        }

        addMessageListeners(onMessage);
        reactNativeWebView.postMessage(
          JSON.stringify({
            id,
            type: "bridge.request",
            key,
            payload: parsedInput,
          }),
        );
      });
    },
  };
}

export function createEnvironmentBridgeAdapter(
  mockHandlers: MockBridgeHandlers,
  capabilities: CapabilityMap = getDefaultBrowserCapabilities(),
  timeoutMs = 10000,
): BridgeAdapter {
  const mockAdapter = createMockBridgeAdapter(mockHandlers, capabilities);
  const webViewAdapter = createWebViewBridgeAdapter(timeoutMs);

  function getAdapter() {
    return typeof window !== "undefined" && window.ReactNativeWebView
      ? webViewAdapter
      : mockAdapter;
  }

  return {
    can(key) {
      return getAdapter().can(key);
    },
    call(key, payload) {
      return getAdapter().call(key, payload);
    },
  };
}

function addMessageListeners(listener: (event: MessageEvent) => void) {
  window.addEventListener("message", listener);

  if (typeof document !== "undefined") {
    document.addEventListener("message", listener as EventListener);
  }
}

function removeMessageListeners(listener: (event: MessageEvent) => void) {
  window.removeEventListener("message", listener);

  if (typeof document !== "undefined") {
    document.removeEventListener("message", listener as EventListener);
  }
}

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage(message: string): void;
    };
  }
}
