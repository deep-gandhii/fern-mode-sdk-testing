import * as core from '../../core';
import {
  ScribeInvalidRequestErrorMessageType,
  scribeInvalidRequestErrorMessageType,
} from './ScribeInvalidRequestErrorMessageType';

export interface ScribeInvalidRequestError {
  messageType: ScribeInvalidRequestErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeInvalidRequestError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeInvalidRequestError: core.serialization.Schema<any, ScribeInvalidRequestError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeInvalidRequestErrorMessageType),
    ),
    error: core.serialization.string(),
  });
export const scribeInvalidRequestErrorResponse = scribeInvalidRequestError;
export const scribeInvalidRequestErrorRequest = scribeInvalidRequestError;
