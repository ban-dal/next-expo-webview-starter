import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const systemSchema = defineBridgeCapabilitySchema({
  "system.ping": {
    capability: "system",
    input: z.object({
      sentAt: z.number(),
    }),
    output: z.object({
      pong: z.literal(true),
      receivedAt: z.number(),
    }),
  },
} as const);
