import * as core from '../../core';
import {
  ScribeAuthErrorMessageType,
  scribeAuthErrorMessageType,
} from './ScribeAuthErrorMessageType';

export interface ScribeAuthError {
  messageType: ScribeAuthErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeAuthError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeAuthError: core.serialization.Schema<any, ScribeAuthError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeAuthErrorMessageType),
    ),
    error: core.serialization.string(),
  });
export const scribeAuthErrorResponse = scribeAuthError;
export const scribeAuthErrorRequest = scribeAuthError;
