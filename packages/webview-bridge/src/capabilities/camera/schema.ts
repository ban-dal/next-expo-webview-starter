import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const cameraSchema = defineBridgeCapabilitySchema({
  "camera.open": {
    capability: "camera",
    input: z.object({
      quality: z.number().min(0).max(1).default(0.8),
      allowsEditing: z.boolean().default(false),
    }),
    output: z.object({
      uri: z.string().min(1),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }),
  },
} as const);
