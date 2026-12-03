import * as core from '../../core';
import { WebhookEventType, webhookEventType } from './WebhookEventType';
import { WebhookTranscriptFormat, webhookTranscriptFormat } from './WebhookTranscriptFormat';

export interface ConvAiWebhooks {
  postCallWebhookId?: string;
  /** List of event types to send via webhook. Options: transcript, audio, call_initiation_failure, answering_machine_detection, unredacted_transcript, unredacted_audio. */
  events?: WebhookEventType[];
  transcriptFormat?: WebhookTranscriptFormat;
  /** When true, JSON post-call transcription webhooks omit the turn-by-turn transcript. Analysis, metadata, and other conversation fields are still sent. Ignored for OpenTelemetry transcript format. */
  excludeTranscript?: boolean;
  /** DEPRECATED: Use 'events' field instead. Whether to send audio data with post-call webhooks for ConvAI conversations */
  sendAudio?: boolean;
}
/**
 * zurg schema for the ConvAiWebhooks model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiWebhooks: core.serialization.Schema<any, ConvAiWebhooks> =
  core.serialization.object({
    postCallWebhookId: core.serialization.property(
      'post_call_webhook_id',
      core.serialization.string().optional(),
    ),
    events: core.serialization.list(core.serialization.lazy(() => webhookEventType)).optional(),
    transcriptFormat: core.serialization.property(
      'transcript_format',
      core.serialization.lazy(() => webhookTranscriptFormat).optional(),
    ),
    excludeTranscript: core.serialization.property(
      'exclude_transcript',
      core.serialization.boolean().optional(),
    ),
    sendAudio: core.serialization.property('send_audio', core.serialization.boolean().optional()),
  });
export const convAiWebhooksResponse = convAiWebhooks;
export const convAiWebhooksRequest = convAiWebhooks;
