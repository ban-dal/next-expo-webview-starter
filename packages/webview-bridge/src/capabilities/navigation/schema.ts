import { z } from "zod";
import { defineBridgeCapabilitySchema } from "../../core/schema";

export const navigationSchema = defineBridgeCapabilitySchema({
  "webview.open": {
    capability: "navigation",
    input: z.object({
      url: z.string().min(1),
      webview: z.enum(["new", "reuse"]).default("new"),
      presentation: z.enum(["push", "modal"]).default("push"),
      title: z.string().optional(),
      webAppId: z.string().optional(),
    }),
    output: z.object({
      opened: z.boolean(),
    }),
  },
} as const);
