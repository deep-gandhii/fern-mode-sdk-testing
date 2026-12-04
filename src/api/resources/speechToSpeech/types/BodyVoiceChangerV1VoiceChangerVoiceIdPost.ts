import * as core from '../../../../core';
import {
  SpeechToSpeechRequestFileFormat,
  speechToSpeechRequestFileFormat,
} from './SpeechToSpeechRequestFileFormat';
import { BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost } from '../client/requests/BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost';

export type BodyVoiceChangerV1VoiceChangerVoiceIdPost =
  BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost;
/**
 * zurg schema for the BodyVoiceChangerV1VoiceChangerVoiceIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVoiceChangerV1VoiceChangerVoiceIdPost = core.serialization.object({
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
    core.serialization.lazy(() => speechToSpeechRequestFileFormat).optional(),
  ),
});
export const bodyVoiceChangerV1VoiceChangerVoiceIdPostResponse =
  bodyVoiceChangerV1VoiceChangerVoiceIdPost;
export const bodyVoiceChangerV1VoiceChangerVoiceIdPostRequest =
  bodyVoiceChangerV1VoiceChangerVoiceIdPost;
