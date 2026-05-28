import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const pushSchema = defineBridgeCapabilitySchema({
  "push.getToken": {
    capability: "push",
    input: z.object({}).default({}),
    output: z.object({
      token: z.string().min(1),
      provider: z.enum(["expo", "fcm", "apns"]),
    }),
  },
} as const);
