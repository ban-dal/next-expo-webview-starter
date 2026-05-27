import { z } from "zod";
import { bridgeErrorSchema } from "./errors";

export const bridgeRequestMessageSchema = z.object({
  id: z.string().min(1),
  type: z.literal("bridge.request"),
  key: z.string().min(1),
  payload: z.unknown(),
});

export type BridgeRequestMessage = z.infer<typeof bridgeRequestMessageSchema>;

export const bridgeSuccessResponseMessageSchema = z.object({
  id: z.string().min(1),
  type: z.literal("bridge.response"),
  ok: z.literal(true),
  payload: z.unknown(),
});

export const bridgeErrorResponseMessageSchema = z.object({
  id: z.string().min(1),
  type: z.literal("bridge.response"),
  ok: z.literal(false),
  error: bridgeErrorSchema,
});

export const bridgeResponseMessageSchema = z.discriminatedUnion("ok", [
  bridgeSuccessResponseMessageSchema,
  bridgeErrorResponseMessageSchema,
]);

export type BridgeResponseMessage = z.infer<typeof bridgeResponseMessageSchema>;

