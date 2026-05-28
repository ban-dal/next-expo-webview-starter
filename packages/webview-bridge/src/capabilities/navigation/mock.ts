import type { CapabilityMock } from "../../mock-types";

export const navigationMockCapability = {
  capability: "navigation",
  browserStatus: "available",
  handlers: {
    "webview.open": async ({ url }) => {
      if (typeof window !== "undefined") {
        window.location.href = url;
      }

      return {
        opened: true,
      };
    },
  },
} satisfies CapabilityMock;
