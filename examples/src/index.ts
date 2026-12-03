import {
  ElevenLabsClient,
  ElevenLabsEnvironment,
  ElevenLabs,
} from '@fern-mode-sdk-testing/elevenlabs-latest-typescript';

(async () => {
  const client = new ElevenLabsClient({ environment: ElevenLabsEnvironment.Production });

  const socket = await client.textToDialogue.realtime({
    modelId: 'eleven_v3_conversational',
    outputFormat: 'mp3_44100_128',
    languageCode: 'language_code',
    syncAlignment: true,
    seed: 2630038723,
    enableLogging: true,
  });

  socket.on('error', (err) => console.error('socket error:', err.message));
  socket.on('message', (message) => console.log('received:', message));

  const textToDialogueClientMessageInputsItem: ElevenLabs.TextToDialogueClientMessageInputsItem = {
    text: 'text',
    voiceId: 'voice_id',
    newTurn: true,
  };

  const textToDialogueClientMessageVoiceSettings: ElevenLabs.TextToDialogueClientMessageVoiceSettings =
    {
      stability: 0.5,
    };

  const textToDialogueClientMessagePronunciationDictionaryLocatorsItem: ElevenLabs.TextToDialogueClientMessagePronunciationDictionaryLocatorsItem =
    {
      pronunciationDictionaryId: 'pronunciation_dictionary_id',
      versionId: 'version_id',
    };

  const textToDialogueClientMessage: ElevenLabs.TextToDialogueClientMessage = {
    inputs: [textToDialogueClientMessageInputsItem],
    flush: true,
    closeSocket: true,
    keepAlive: true,
    xiApiKey: 'xi_api_key',
    authorization: 'authorization',
    singleUseToken: 'single_use_token',
    voices: ['voices'],
    voiceSettings: textToDialogueClientMessageVoiceSettings,
    pronunciationDictionaryLocators: [
      textToDialogueClientMessagePronunciationDictionaryLocatorsItem,
    ],
  };

  socket.sendPublish(textToDialogueClientMessage);

  socket.close();
})();
