import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const bleSchema = defineBridgeCapabilitySchema({
  "ble.scan": {
    capability: "ble",
    input: z.object({
      timeoutMs: z.number().int().positive().max(30000).default(5000),
    }),
    output: z.object({
      devices: z.array(
        z.object({
          id: z.string(),
          name: z.string().optional(),
          rssi: z.number().optional(),
        }),
      ),
    }),
  },
} as const);
