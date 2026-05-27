import {
  bridgeRequestMessageSchema,
  isBridgeKey,
  normalizeBridgeError,
  parseBridgeInput,
  parseBridgeOutput,
  type BridgeInput,
  type BridgeKey,
  type BridgeOutput,
  type BridgeRequestMessage,
  type BridgeResponseMessage,
} from "@starter/bridge-contract";

export type BridgeHandlers = {
  [TKey in BridgeKey]?: (
    payload: BridgeInput<TKey>,
  ) => Promise<BridgeOutput<TKey>> | BridgeOutput<TKey>;
};

export interface BridgeServer {
  handleMessage(message: string | BridgeRequestMessage): Promise<BridgeResponseMessage>;
}

export function createBridgeServer(handlers: BridgeHandlers): BridgeServer {
  return {
    async handleMessage(message) {
      let messagePayload: unknown;
      try {
        messagePayload = typeof message === "string" ? JSON.parse(message) : message;
      } catch (error) {
        return {
          id: "unknown",
          type: "bridge.response",
          ok: false,
          error: {
            code: "INVALID_PAYLOAD",
            message: error instanceof Error ? error.message : "Invalid bridge message JSON.",
          },
        };
      }

      const parsedMessage = bridgeRequestMessageSchema.safeParse(messagePayload);

      if (!parsedMessage.success) {
        return {
          id: "unknown",
          type: "bridge.response",
          ok: false,
          error: {
            code: "INVALID_PAYLOAD",
            message: parsedMessage.error.message,
          },
        };
      }

      const { id, key, payload } = parsedMessage.data;
      if (!isBridgeKey(key)) {
        return {
          id,
          type: "bridge.response",
          ok: false,
          error: {
            code: "HANDLER_NOT_FOUND",
            key,
            message: `Unknown bridge key: ${key}.`,
          },
        };
      }

      const handler = handlers[key];
      if (!handler) {
        return {
          id,
          type: "bridge.response",
          ok: false,
          error: {
            code: "HANDLER_NOT_FOUND",
            key,
            message: `No native handler registered for ${key}.`,
          },
        };
      }

      try {
        const parsedInput = parseBridgeInput(key, payload);
        const output = await handler(parsedInput as never);
        return {
          id,
          type: "bridge.response",
          ok: true,
          payload: parseBridgeOutput(key, output),
        };
      } catch (error) {
        return {
          id,
          type: "bridge.response",
          ok: false,
          error: normalizeBridgeError(error, {
            code: "HANDLER_FAILED",
            key,
            message: `Bridge handler failed for ${key}.`,
          }),
        };
      }
    },
  };
}
