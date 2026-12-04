import * as core from '../../core';

/**
 * Voice settings for the connection.
 */
export interface TextToDialogueMultiClientMessageVoiceSettings {
  /** Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion. */
  stability?: number;
}
/**
 * zurg schema for the TextToDialogueMultiClientMessageVoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textToDialogueMultiClientMessageVoiceSettings: core.serialization.Schema<
  any,
  TextToDialogueMultiClientMessageVoiceSettings
> = core.serialization.object({
  stability: core.serialization.number().optional(),
});
export const textToDialogueMultiClientMessageVoiceSettingsResponse =
  textToDialogueMultiClientMessageVoiceSettings;
export const textToDialogueMultiClientMessageVoiceSettingsRequest =
  textToDialogueMultiClientMessageVoiceSettings;
