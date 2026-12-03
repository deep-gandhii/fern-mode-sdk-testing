import * as core from '../../core';

export interface OpenAiFunctionTool {
  name: string;
  description?: string;
  parameters?: Record<string, unknown>;
}
/**
 * zurg schema for the OpenAiFunctionTool model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiFunctionTool: core.serialization.Schema<any, OpenAiFunctionTool> =
  core.serialization.object({
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    parameters: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
  });
export const openAiFunctionToolResponse = openAiFunctionTool;
export const openAiFunctionToolRequest = openAiFunctionTool;
