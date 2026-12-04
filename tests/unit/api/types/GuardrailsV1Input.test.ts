import { describe, it, expect } from '@jest/globals';
import {
  guardrailsV1Input,
  guardrailsV1InputRequest,
  guardrailsV1InputResponse,
} from '../../../../src/api/types/GuardrailsV1Input';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GuardrailsV1Input', () => {
  it('round-trips fully populated', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      content: {
        executionMode: 'streaming',
        config: {
          sexual: { isEnabled: true, threshold: 1 },
          violence: { isEnabled: true, threshold: 1 },
          harassment: { isEnabled: true, threshold: 1 },
          selfHarm: { isEnabled: true, threshold: 1 },
          profanity: { isEnabled: true, threshold: 1 },
          religionOrPolitics: { isEnabled: true, threshold: 1 },
          medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
        },
        triggerAction: { type: 'end_call' },
      },
      custom: {
        config: {
          configs: [
            {
              isEnabled: true,
              name: 'test-value',
              prompt: 'test-value',
              executionMode: 'streaming',
              model: 'gemini-2.5-flash-lite',
              serviceTier: 'standard',
              historyMessageCount: 0,
              triggerAction: { type: 'end_call' },
              evaluateFullResponseOnly: true,
            },
          ],
        },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit version', () => {
    const value = {
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      content: {
        executionMode: 'streaming',
        config: {
          sexual: { isEnabled: true, threshold: 1 },
          violence: { isEnabled: true, threshold: 1 },
          harassment: { isEnabled: true, threshold: 1 },
          selfHarm: { isEnabled: true, threshold: 1 },
          profanity: { isEnabled: true, threshold: 1 },
          religionOrPolitics: { isEnabled: true, threshold: 1 },
          medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
        },
        triggerAction: { type: 'end_call' },
      },
      custom: {
        config: {
          configs: [
            {
              isEnabled: true,
              name: 'test-value',
              prompt: 'test-value',
              executionMode: 'streaming',
              model: 'gemini-2.5-flash-lite',
              serviceTier: 'standard',
              historyMessageCount: 0,
              triggerAction: { type: 'end_call' },
              evaluateFullResponseOnly: true,
            },
          ],
        },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit focus', () => {
    const value = {
      version: '1',
      promptInjection: { isEnabled: true },
      content: {
        executionMode: 'streaming',
        config: {
          sexual: { isEnabled: true, threshold: 1 },
          violence: { isEnabled: true, threshold: 1 },
          harassment: { isEnabled: true, threshold: 1 },
          selfHarm: { isEnabled: true, threshold: 1 },
          profanity: { isEnabled: true, threshold: 1 },
          religionOrPolitics: { isEnabled: true, threshold: 1 },
          medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
        },
        triggerAction: { type: 'end_call' },
      },
      custom: {
        config: {
          configs: [
            {
              isEnabled: true,
              name: 'test-value',
              prompt: 'test-value',
              executionMode: 'streaming',
              model: 'gemini-2.5-flash-lite',
              serviceTier: 'standard',
              historyMessageCount: 0,
              triggerAction: { type: 'end_call' },
              evaluateFullResponseOnly: true,
            },
          ],
        },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promptInjection', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      content: {
        executionMode: 'streaming',
        config: {
          sexual: { isEnabled: true, threshold: 1 },
          violence: { isEnabled: true, threshold: 1 },
          harassment: { isEnabled: true, threshold: 1 },
          selfHarm: { isEnabled: true, threshold: 1 },
          profanity: { isEnabled: true, threshold: 1 },
          religionOrPolitics: { isEnabled: true, threshold: 1 },
          medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
        },
        triggerAction: { type: 'end_call' },
      },
      custom: {
        config: {
          configs: [
            {
              isEnabled: true,
              name: 'test-value',
              prompt: 'test-value',
              executionMode: 'streaming',
              model: 'gemini-2.5-flash-lite',
              serviceTier: 'standard',
              historyMessageCount: 0,
              triggerAction: { type: 'end_call' },
              evaluateFullResponseOnly: true,
            },
          ],
        },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      custom: {
        config: {
          configs: [
            {
              isEnabled: true,
              name: 'test-value',
              prompt: 'test-value',
              executionMode: 'streaming',
              model: 'gemini-2.5-flash-lite',
              serviceTier: 'standard',
              historyMessageCount: 0,
              triggerAction: { type: 'end_call' },
              evaluateFullResponseOnly: true,
            },
          ],
        },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit custom', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      content: {
        executionMode: 'streaming',
        config: {
          sexual: { isEnabled: true, threshold: 1 },
          violence: { isEnabled: true, threshold: 1 },
          harassment: { isEnabled: true, threshold: 1 },
          selfHarm: { isEnabled: true, threshold: 1 },
          profanity: { isEnabled: true, threshold: 1 },
          religionOrPolitics: { isEnabled: true, threshold: 1 },
          medicalAndLegalInformation: { isEnabled: true, threshold: 1 },
        },
        triggerAction: { type: 'end_call' },
      },
    } as never;
    const wire = guardrailsV1InputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1InputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
