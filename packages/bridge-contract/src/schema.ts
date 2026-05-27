import { z } from "zod";

export const bridgeRegistry = {
  "system.ping": {
    input: z.object({
      sentAt: z.number(),
    }),
    output: z.object({
      pong: z.literal(true),
      receivedAt: z.number(),
    }),
    capability: "system",
  },
  "camera.open": {
    input: z.object({
      quality: z.number().min(0).max(1).default(0.8),
      allowsEditing: z.boolean().default(false),
    }),
    output: z.object({
      uri: z.string().min(1),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }),
    capability: "camera",
  },
  "ocr.scanText": {
    input: z.object({
      imageUri: z.string().min(1),
      languageHints: z.array(z.string()).default([]),
    }),
    output: z.object({
      text: z.string(),
      confidence: z.number().min(0).max(1),
    }),
    capability: "ocr",
  },
  "push.getToken": {
    input: z.object({}).default({}),
    output: z.object({
      token: z.string().min(1),
      provider: z.enum(["expo", "fcm", "apns"]),
    }),
    capability: "push",
  },
  "ble.scan": {
    input: z.object({
      timeoutMs: z.number().int().positive().max(30000).default(5000),
    }),
    output: z.object({
      devices: z.array(
        z.object({
          id: z.string(),
          name: z.string().optional(),
          rssi: z.number().optional(),
        }),
      ),
    }),
    capability: "ble",
  },
  "webview.open": {
    input: z.object({
      url: z.string().min(1),
      webview: z.enum(["new", "reuse"]).default("new"),
      presentation: z.enum(["push", "modal"]).default("push"),
      title: z.string().optional(),
      webAppId: z.string().optional(),
    }),
    output: z.object({
      opened: z.boolean(),
    }),
    capability: "webview",
  },
  "payment.start": {
    input: z.object({
      orderId: z.string().min(1),
      amount: z.number().positive(),
      currency: z.string().length(3),
    }),
    output: z.object({
      status: z.enum(["started", "unsupported"]),
      checkoutUrl: z.string().url().optional(),
    }),
    capability: "payment",
  },
} as const;

export type BridgeRegistry = typeof bridgeRegistry;
export type BridgeKey = keyof BridgeRegistry;
export type BridgeInput<TKey extends BridgeKey> = z.input<BridgeRegistry[TKey]["input"]>;
export type BridgeOutput<TKey extends BridgeKey> = z.output<BridgeRegistry[TKey]["output"]>;
export type BridgeCapability = BridgeRegistry[BridgeKey]["capability"];

export function isBridgeKey(key: string): key is BridgeKey {
  return key in bridgeRegistry;
}

export function parseBridgeInput<TKey extends BridgeKey>(
  key: TKey,
  input: unknown,
): z.output<BridgeRegistry[TKey]["input"]> {
  return bridgeRegistry[key].input.parse(input);
}

export function parseBridgeOutput<TKey extends BridgeKey>(
  key: TKey,
  output: unknown,
): BridgeOutput<TKey> {
  return bridgeRegistry[key].output.parse(output) as BridgeOutput<TKey>;
}
