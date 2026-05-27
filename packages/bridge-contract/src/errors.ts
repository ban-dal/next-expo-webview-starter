import { z } from "zod";

export const bridgeErrorCodeSchema = z.enum([
  "NATIVE_UNAVAILABLE",
  "INVALID_PAYLOAD",
  "INVALID_RESPONSE",
  "HANDLER_NOT_FOUND",
  "HANDLER_FAILED",
  "TIMEOUT",
]);

export type BridgeErrorCode = z.infer<typeof bridgeErrorCodeSchema>;

export const bridgeErrorSchema = z.object({
  code: bridgeErrorCodeSchema,
  message: z.string(),
  key: z.string().optional(),
  cause: z.unknown().optional(),
});

export type BridgeErrorShape = z.infer<typeof bridgeErrorSchema>;

export class BridgeError extends Error {
  readonly code: BridgeErrorCode;
  readonly key?: string;
  readonly cause?: unknown;

  constructor(error: BridgeErrorShape) {
    super(error.message);
    this.name = "BridgeError";
    this.code = error.code;
    this.key = error.key;
    this.cause = error.cause;
  }

  toJSON(): BridgeErrorShape {
    return {
      code: this.code,
      message: this.message,
      key: this.key,
      cause: this.cause,
    };
  }
}

export function normalizeBridgeError(error: unknown, fallback: BridgeErrorShape): BridgeErrorShape {
  if (error instanceof BridgeError) {
    return error.toJSON();
  }

  const parsed = bridgeErrorSchema.safeParse(error);
  if (parsed.success) {
    return parsed.data;
  }

  if (error instanceof Error) {
    return {
      ...fallback,
      message: error.message,
      cause: error.name,
    };
  }

  return fallback;
}

