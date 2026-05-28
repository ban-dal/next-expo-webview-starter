import { z } from "zod";

export type BridgeCapabilitySchemaDefinition = {
  capability: string;
  input: z.ZodTypeAny;
  output: z.ZodTypeAny;
};

export function defineBridgeCapabilitySchema<
  const TSchema extends Record<string, BridgeCapabilitySchemaDefinition>,
>(schema: TSchema) {
  return schema;
}
