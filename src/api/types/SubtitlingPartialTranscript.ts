import * as core from '../../core';
import {
  SubtitlingPartialTranscriptMessageType,
  subtitlingPartialTranscriptMessageType,
} from './SubtitlingPartialTranscriptMessageType';

export interface SubtitlingPartialTranscript {
  messageType: 'partial_transcript';
  text: string;
}
/**
 * zurg schema for the SubtitlingPartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingPartialTranscript: core.serialization.Schema<
  any,
  SubtitlingPartialTranscript
> = core.serialization.object({
  text: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingPartialTranscript>;
export const subtitlingPartialTranscriptResponse = subtitlingPartialTranscript;
export const subtitlingPartialTranscriptRequest = subtitlingPartialTranscript;
