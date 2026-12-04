import * as core from '../../core';
import { ScribeErrorMessageType, scribeErrorMessageType } from './ScribeErrorMessageType';

export interface ScribeError {
  messageType: ScribeErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeError: core.serialization.Schema<any, ScribeError> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeErrorMessageType),
  ),
  error: core.serialization.string(),
});
export const scribeErrorResponse = scribeError;
export const scribeErrorRequest = scribeError;
