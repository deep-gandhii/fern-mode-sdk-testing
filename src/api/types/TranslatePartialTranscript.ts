import * as core from '../../core';
import {
  TranslatePartialTranscriptMessageType,
  translatePartialTranscriptMessageType,
} from './TranslatePartialTranscriptMessageType';

export interface TranslatePartialTranscript {
  messageType: 'partial_transcript';
  text: string;
}
/**
 * zurg schema for the TranslatePartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translatePartialTranscript: core.serialization.Schema<
  any,
  TranslatePartialTranscript
> = core.serialization.object({
  text: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TranslatePartialTranscript>;
export const translatePartialTranscriptResponse = translatePartialTranscript;
export const translatePartialTranscriptRequest = translatePartialTranscript;
