import type { BridgeHandlers } from "./core/server";
import type { CapabilityStatus } from "./schema";

export interface CapabilityMock {
  capability: string;
  browserStatus: CapabilityStatus;
  handlers: Partial<BridgeHandlers>;
}
