import type { CapabilityMock } from "../../mock-types";

export const paymentMockCapability = {
  capability: "payment",
  browserStatus: "mocked",
  handlers: {},
} satisfies CapabilityMock;
