import * as core from '../../core';
import {
  TranslateFinalTranscriptMessageType,
  translateFinalTranscriptMessageType,
} from './TranslateFinalTranscriptMessageType';

export interface TranslateFinalTranscript {
  messageType: 'final_transcript';
  text: string;
}
/**
 * zurg schema for the TranslateFinalTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateFinalTranscript: core.serialization.Schema<any, TranslateFinalTranscript> =
  core.serialization.object({
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateFinalTranscript>;
export const translateFinalTranscriptResponse = translateFinalTranscript;
export const translateFinalTranscriptRequest = translateFinalTranscript;
