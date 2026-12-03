import * as core from '../../core';
import {
  ScribeTranscriberErrorMessageType,
  scribeTranscriberErrorMessageType,
} from './ScribeTranscriberErrorMessageType';

export interface ScribeTranscriberError {
  messageType: ScribeTranscriberErrorMessageType;
  error: string;
}
/**
 * zurg schema for the ScribeTranscriberError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeTranscriberError: core.serialization.Schema<any, ScribeTranscriberError> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => scribeTranscriberErrorMessageType),
    ),
    error: core.serialization.string(),
  });
export const scribeTranscriberErrorResponse = scribeTranscriberError;
export const scribeTranscriberErrorRequest = scribeTranscriberError;
