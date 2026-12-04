import * as core from '../../core';

/**
 * Voice settings for the connection.
 */
export interface TextToDialogueClientMessageVoiceSettings {
  /** Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion. */
  stability?: number;
}
/**
 * zurg schema for the TextToDialogueClientMessageVoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textToDialogueClientMessageVoiceSettings: core.serialization.Schema<
  any,
  TextToDialogueClientMessageVoiceSettings
> = core.serialization.object({
  stability: core.serialization.number().optional(),
});
export const textToDialogueClientMessageVoiceSettingsResponse =
  textToDialogueClientMessageVoiceSettings;
export const textToDialogueClientMessageVoiceSettingsRequest =
  textToDialogueClientMessageVoiceSettings;
