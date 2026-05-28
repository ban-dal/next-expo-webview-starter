import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const ocrSchema = defineBridgeCapabilitySchema({
  "ocr.scanText": {
    capability: "ocr",
    input: z.object({
      imageUri: z.string().min(1),
      languageHints: z.array(z.string()).default([]),
    }),
    output: z.object({
      text: z.string(),
      confidence: z.number().min(0).max(1),
    }),
  },
} as const);
