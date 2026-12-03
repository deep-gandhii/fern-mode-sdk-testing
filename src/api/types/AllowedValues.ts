import * as core from '../../core';

export interface AllowedValues {
  /** Name of a dynamic variable that must resolve to a JSON array of permitted values, e.g. ["ws_alpha", "ws_beta"]. System variables work only if they resolve to a list. */
  dynamicVariable: string;
}
/**
 * zurg schema for the AllowedValues model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const allowedValues: core.serialization.Schema<any, AllowedValues> =
  core.serialization.object({
    dynamicVariable: core.serialization.property('dynamic_variable', core.serialization.string()),
  });
export const allowedValuesResponse = allowedValues;
export const allowedValuesRequest = allowedValues;
