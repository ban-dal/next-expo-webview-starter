import { z } from "zod";
import { systemSchema } from "./capabilities/system/schema";
import { navigationSchema } from "./capabilities/navigation/schema";
import { cameraSchema } from "./capabilities/camera/schema";
import { ocrSchema } from "./capabilities/ocr/schema";
import { pushSchema } from "./capabilities/push/schema";
import { bleSchema } from "./capabilities/ble/schema";
import { paymentSchema } from "./capabilities/payment/schema";
import { defaultBrowserCapabilities } from "./mock";
export * from "./core/errors";
export * from "./core/messages";
export { defineBridgeCapabilitySchema } from "./core/schema";
export type { BridgeCapabilitySchemaDefinition } from "./core/schema";

export const bridgeRegistry = {
  ...systemSchema,
  ...navigationSchema,
  ...cameraSchema,
  ...ocrSchema,
  ...pushSchema,
  ...bleSchema,
  ...paymentSchema,
} as const;

export type BridgeRegistry = typeof bridgeRegistry;
export type BridgeKey = keyof BridgeRegistry;
export type BridgeInput<TKey extends BridgeKey> = z.input<BridgeRegistry[TKey]["input"]>;
export type BridgeOutput<TKey extends BridgeKey> = z.output<BridgeRegistry[TKey]["output"]>;
export type BridgeCapability = BridgeRegistry[BridgeKey]["capability"];
export type CapabilityStatus = "available" | "mocked" | "unavailable";
export type CapabilityMap = Partial<Record<BridgeCapability, CapabilityStatus>>;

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

export function getBridgeCapability(key: BridgeKey): BridgeCapability {
  return bridgeRegistry[key].capability;
}

export function getDefaultBrowserCapabilities(): CapabilityMap {
  return { ...defaultBrowserCapabilities };
}
