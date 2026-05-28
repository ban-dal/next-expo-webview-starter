import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const paymentSchema = defineBridgeCapabilitySchema({
  "payment.start": {
    capability: "payment",
    input: z.object({
      orderId: z.string().min(1),
      amount: z.number().positive(),
      currency: z.string().length(3),
    }),
    output: z.object({
      status: z.enum(["started", "unsupported"]),
      checkoutUrl: z.string().url().optional(),
    }),
  },
} as const);
