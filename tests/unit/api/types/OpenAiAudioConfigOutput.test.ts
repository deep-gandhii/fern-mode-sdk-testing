import { describe, it, expect } from '@jest/globals';
import {
  openAiAudioConfigOutput,
  openAiAudioConfigOutputRequest,
  openAiAudioConfigOutputResponse,
} from '../../../../src/api/types/OpenAiAudioConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiAudioConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      input: {
        format: { type: 'audio/pcm', rate: 1 },
        transcription: { language: 'test-value' },
        turnDetection: {
          type: 'semantic_vad',
          eagerness: 'low',
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        pacing: 'realtime',
      },
      output: { format: { type: 'audio/pcm' }, voice: 'test-value' },
    } as never;
    const wire = openAiAudioConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit input', () => {
    const value = { output: { format: { type: 'audio/pcm' }, voice: 'test-value' } } as never;
    const wire = openAiAudioConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit output', () => {
    const value = {
      input: {
        format: { type: 'audio/pcm', rate: 1 },
        transcription: { language: 'test-value' },
        turnDetection: {
          type: 'semantic_vad',
          eagerness: 'low',
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        pacing: 'realtime',
      },
    } as never;
    const wire = openAiAudioConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
