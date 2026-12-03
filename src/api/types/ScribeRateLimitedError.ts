import * as core from '../../core';
import {
  ScribeRateLimitedErrorMessageType,
  scribeRateLimitedErrorMessageType,
} from './ScribeRateLimitedErrorMessageType';

export interface ScribeRateLimitedError {
  messageType: ScribeRateLimitedErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeRateLimitedError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeRateLimitedError: core.serialization.Schema<any, ScribeRateLimitedError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeRateLimitedErrorMessageType),
    ),
    error: core.serialization.string(),
  });
export const scribeRateLimitedErrorResponse = scribeRateLimitedError;
export const scribeRateLimitedErrorRequest = scribeRateLimitedError;
