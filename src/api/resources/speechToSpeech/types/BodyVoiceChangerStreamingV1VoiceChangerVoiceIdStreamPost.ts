import * as core from '../../../../core';
import {
  SpeechToSpeechStreamRequestFileFormat,
  speechToSpeechStreamRequestFileFormat,
} from './SpeechToSpeechStreamRequestFileFormat';
import { BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost } from '../client/requests/BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost';

export type BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost =
  BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost;
/**
 * zurg schema for the BodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost = core.serialization.object({
  audio: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.string().optional(),
  ),
  seed: core.serialization.number().optional(),
  removeBackgroundNoise: core.serialization.property(
    'remove_background_noise',
    core.serialization.boolean().optional(),
  ),
  fileFormat: core.serialization.property(
    'file_format',
    core.serialization.lazy(() => speechToSpeechStreamRequestFileFormat).optional(),
  ),
});
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostResponse =
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost;
export const bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPostRequest =
  bodyVoiceChangerStreamingV1VoiceChangerVoiceIdStreamPost;
