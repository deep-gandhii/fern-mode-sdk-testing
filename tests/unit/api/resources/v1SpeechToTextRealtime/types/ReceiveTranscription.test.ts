import { describe, it, expect } from '@jest/globals';
import {
  receiveTranscription,
  receiveTranscriptionRequest,
  receiveTranscriptionResponse,
} from '../../../../../../src/api/resources/v1SpeechToTextRealtime/types/ReceiveTranscription';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveTranscription', () => {
  it('accepts branch: SessionStarted', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 'test-value',
      config: {
        sampleRate: 1,
        audioFormat: 'pcm_8000',
        languageCode: 'test-value',
        secondaryLanguages: ['test-value'],
        timestampsGranularity: 'none',
        vadCommitStrategy: true,
        vadSilenceThresholdSecs: 1,
        vadThreshold: 1,
        minSpeechDurationMs: 1,
        minSilenceDurationMs: 1,
        maxTokensToRecompute: 1,
        modelId: 'scribe_v2_realtime',
        disableLogging: true,
        includeTimestamps: true,
        includeLanguageDetection: true,
        filterBackgroundAudio: true,
        keyterms: ['test-value'],
        noVerbatim: true,
        entityDetection: ['test-value'],
        entityRedaction: ['test-value'],
        entityRedactionMode: 'test-value',
        keepaliveIntervalMs: 1,
      },
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: PartialTranscript', () => {
    const value = {
      messageType: 'partial_transcript',
      text: 'test-value',
      turnProbability: 1,
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CommittedTranscript', () => {
    const value = {
      messageType: 'committed_transcript',
      text: 'test-value',
      segmentIndex: 1,
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: DiarizedTranscript', () => {
    const value = {
      messageType: 'diarized_transcript',
      segmentIndex: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SpeakersMerged', () => {
    const value = {
      messageType: 'speakers_merged',
      fromSpeakerId: 'test-value',
      toSpeakerId: 'test-value',
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SpeakerNames', () => {
    const value = { messageType: 'speaker_names', speakerNames: { key: 'test-value' } } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CommittedTranscriptWithTimestamps', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      text: 'test-value',
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CommittedTranscriptEntities', () => {
    const value = {
      messageType: 'committed_transcript_entities',
      text: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: RedactedTranscript', () => {
    const value = {
      messageType: 'redacted_transcript',
      text: 'test-value',
      redactedText: 'test-value',
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: EditedTranscript', () => {
    const value = {
      messageType: 'test-value',
      text: 'test-value',
      editedText: 'test-value',
    } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeWarning', () => {
    const value = { messageType: 'warning', warning: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeError', () => {
    const value = { messageType: 'error', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeAuthError', () => {
    const value = { messageType: 'auth_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeQuotaExceededError', () => {
    const value = { messageType: 'quota_exceeded', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeThrottledError', () => {
    const value = { messageType: 'commit_throttled', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeUnacceptedTermsError', () => {
    const value = { messageType: 'unaccepted_terms', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeRateLimitedError', () => {
    const value = { messageType: 'rate_limited', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeQueueOverflowError', () => {
    const value = { messageType: 'queue_overflow', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeResourceExhaustedError', () => {
    const value = { messageType: 'resource_exhausted', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeSessionTimeLimitExceededError', () => {
    const value = { messageType: 'session_time_limit_exceeded', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeInputError', () => {
    const value = { messageType: 'input_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeInvalidRequestError', () => {
    const value = { messageType: 'invalid_request', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeChunkSizeExceededError', () => {
    const value = { messageType: 'chunk_size_exceeded', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeInsufficientAudioActivityError', () => {
    const value = { messageType: 'insufficient_audio_activity', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ScribeTranscriberError', () => {
    const value = { messageType: 'transcriber_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranscriptionResponse.parseOrThrow(receiveTranscriptionRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
