import { describe, expect, it } from "vitest";
import { createBridgeServer } from "./native";

describe("webview bridge native entrypoint", () => {
  it("dispatches valid requests to registered handlers", async () => {
    const server = createBridgeServer({
      "system.ping": ({ sentAt }) => ({ pong: true, receivedAt: sentAt + 1 }),
    });

    await expect(
      server.handleMessage({
        id: "1",
        type: "bridge.request",
        key: "system.ping",
        payload: { sentAt: 10 },
      }),
    ).resolves.toEqual({
      id: "1",
      type: "bridge.response",
      ok: true,
      payload: { pong: true, receivedAt: 11 },
    });
  });

  it("rejects unknown bridge keys", async () => {
    const server = createBridgeServer({});
    const response = await server.handleMessage({
      id: "1",
      type: "bridge.request",
      key: "camera.capture",
      payload: {},
    });

    expect(response.ok).toBe(false);
    expect(response.ok === false ? response.error.code : null).toBe("HANDLER_NOT_FOUND");
  });
});
