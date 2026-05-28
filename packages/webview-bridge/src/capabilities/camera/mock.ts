import { BridgeError } from "../../core/errors";
import type { CapabilityMock } from "../../mock-types";

export const cameraMockCapability = {
  capability: "camera",
  browserStatus: "unavailable",
  handlers: {
    "camera.open": async () => {
      throw new BridgeError({
        code: "NATIVE_UNAVAILABLE",
        key: "camera.open",
        message: "Camera is unavailable in browser.",
      });
    },
  },
} satisfies CapabilityMock;
