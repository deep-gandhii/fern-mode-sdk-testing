import * as core from '../../core';
import {
  SubtitlingFinalTranscriptMessageType,
  subtitlingFinalTranscriptMessageType,
} from './SubtitlingFinalTranscriptMessageType';

export interface SubtitlingFinalTranscript {
  messageType: 'final_transcript';
  text: string;
}
/**
 * zurg schema for the SubtitlingFinalTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingFinalTranscript: core.serialization.Schema<any, SubtitlingFinalTranscript> =
  core.serialization.object({
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SubtitlingFinalTranscript>;
export const subtitlingFinalTranscriptResponse = subtitlingFinalTranscript;
export const subtitlingFinalTranscriptRequest = subtitlingFinalTranscript;
