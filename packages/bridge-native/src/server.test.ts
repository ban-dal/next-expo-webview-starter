import { describe, expect, it } from "vitest";
import { createBridgeServer } from "./server";

describe("bridge native server", () => {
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

  it("returns an invalid payload response for malformed JSON messages", async () => {
    const server = createBridgeServer({});
    const response = await server.handleMessage("{not-json");

    expect(response.ok).toBe(false);
    expect(response.ok === false ? response.error.code : null).toBe("INVALID_PAYLOAD");
  });

  it("validates handler responses before sending them to web", async () => {
    const server = createBridgeServer({
      "camera.open": async () => ({ uri: "", width: -1, height: 0 }) as never,
    });

    const response = await server.handleMessage({
      id: "1",
      type: "bridge.request",
      key: "camera.open",
      payload: {},
    });

    expect(response.ok).toBe(false);
    expect(response.ok === false ? response.error.code : null).toBe("HANDLER_FAILED");
  });
});
