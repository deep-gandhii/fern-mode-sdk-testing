import * as core from '../../core';
import {
  ScribeSessionTimeLimitExceededErrorMessageType,
  scribeSessionTimeLimitExceededErrorMessageType,
} from './ScribeSessionTimeLimitExceededErrorMessageType';

export interface ScribeSessionTimeLimitExceededError {
  messageType: ScribeSessionTimeLimitExceededErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeSessionTimeLimitExceededError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeSessionTimeLimitExceededError: core.serialization.Schema<
  any,
  ScribeSessionTimeLimitExceededError
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeSessionTimeLimitExceededErrorMessageType),
  ),
  error: core.serialization.string(),
});
export const scribeSessionTimeLimitExceededErrorResponse = scribeSessionTimeLimitExceededError;
export const scribeSessionTimeLimitExceededErrorRequest = scribeSessionTimeLimitExceededError;
