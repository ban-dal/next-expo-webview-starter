import { bleMockCapability } from "./capabilities/ble/mock";
import { cameraMockCapability } from "./capabilities/camera/mock";
import { navigationMockCapability } from "./capabilities/navigation/mock";
import { ocrMockCapability } from "./capabilities/ocr/mock";
import { paymentMockCapability } from "./capabilities/payment/mock";
import { pushMockCapability } from "./capabilities/push/mock";
import { systemMockCapability } from "./capabilities/system/mock";
import type { BridgeHandlers } from "./core/server";
import type { CapabilityMap } from "./schema";

const mockCapabilities = [
  systemMockCapability,
  navigationMockCapability,
  cameraMockCapability,
  ocrMockCapability,
  pushMockCapability,
  bleMockCapability,
  paymentMockCapability,
] as const;

export const defaultMockBridgeHandlers = mockCapabilities.reduce<Partial<BridgeHandlers>>(
  (handlers, capability) => ({
    ...handlers,
    ...capability.handlers,
  }),
  {},
);

export const defaultBrowserCapabilities = mockCapabilities.reduce<CapabilityMap>(
  (capabilities, capability) => ({
    ...capabilities,
    [capability.capability]: capability.browserStatus,
  }),
  {},
);

export {
  bleMockCapability,
  cameraMockCapability,
  navigationMockCapability,
  ocrMockCapability,
  paymentMockCapability,
  pushMockCapability,
  systemMockCapability,
};
