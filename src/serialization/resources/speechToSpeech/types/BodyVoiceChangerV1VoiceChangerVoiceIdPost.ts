import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyVoiceChangerV1VoiceChangerVoiceIdPostRequest,
  bodyVoiceChangerV1VoiceChangerVoiceIdPostResponse,
} from '../../../../api/resources/speechToSpeech/types/BodyVoiceChangerV1VoiceChangerVoiceIdPost';
import type { SpeechToSpeechRequestFileFormat } from './SpeechToSpeechRequestFileFormat';

export const BodyVoiceChangerV1VoiceChangerVoiceIdPost: core.serialization.Schema<
  BodyVoiceChangerV1VoiceChangerVoiceIdPost.Raw,
  ElevenLabs.speechToSpeech.BodyVoiceChangerV1VoiceChangerVoiceIdPost
> = bodyVoiceChangerV1VoiceChangerVoiceIdPostResponse as unknown as core.serialization.Schema<
  BodyVoiceChangerV1VoiceChangerVoiceIdPost.Raw,
  ElevenLabs.speechToSpeech.BodyVoiceChangerV1VoiceChangerVoiceIdPost
>;

export declare namespace BodyVoiceChangerV1VoiceChangerVoiceIdPost {
  export interface Raw {
    audio: core.file.Uploadable;
    model_id?: string | null;
    voice_settings?: string | null;
    seed?: number | null;
    remove_background_noise?: boolean | null;
    file_format?: SpeechToSpeechRequestFileFormat.Raw | null;
  }
}
