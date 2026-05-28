import { createBridgeClient, createEnvironmentBridgeAdapter } from "@starter/webview-bridge/web";

export const bridge = createBridgeClient(
  createEnvironmentBridgeAdapter({
    "system.ping": ({ sentAt }) => ({ pong: true, receivedAt: sentAt + 1 }),
    "payment.start": ({ orderId, amount, currency }) => ({
      status: "unsupported",
      checkoutUrl: `https://payments.example.test/checkout?orderId=${orderId}&amount=${amount}&currency=${currency}`,
    }),
  }),
);
