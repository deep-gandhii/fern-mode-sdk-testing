import * as core from '../../core';
import {
  ScribeQuotaExceededErrorMessageType,
  scribeQuotaExceededErrorMessageType,
} from './ScribeQuotaExceededErrorMessageType';

export interface ScribeQuotaExceededError {
  messageType: ScribeQuotaExceededErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeQuotaExceededError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeQuotaExceededError: core.serialization.Schema<any, ScribeQuotaExceededError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeQuotaExceededErrorMessageType),
    ),
    error: core.serialization.string(),
  });
export const scribeQuotaExceededErrorResponse = scribeQuotaExceededError;
export const scribeQuotaExceededErrorRequest = scribeQuotaExceededError;
