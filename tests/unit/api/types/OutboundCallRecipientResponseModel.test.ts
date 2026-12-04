import { describe, it, expect } from '@jest/globals';
import {
  outboundCallRecipientResponseModel,
  outboundCallRecipientResponseModelRequest,
  outboundCallRecipientResponseModelResponse,
} from '../../../../src/api/types/OutboundCallRecipientResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OutboundCallRecipientResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: { keywords: ['test-value'] },
          turn: {
            softTimeoutConfig: {
              message: 'test-value',
              additionalSoftTimeoutMessages: ['test-value'],
            },
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            modelId: 'eleven_turbo_v2',
            voiceId: 'test-value',
            supportedVoices: [
              {
                label: 'test-value',
                voiceId: 'test-value',
                description: 'test-value',
                language: 'test-value',
                modelFamily: 'turbo',
                optimizeStreamingLatency: 0,
                stability: 0,
                speed: 0.7,
                similarityBoost: 0,
                cloneStrength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarityBoost: 1,
            cloneStrength: 1,
            pronunciationDictionaryLocators: [
              { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
            ],
          },
          conversation: { textOnly: true, maxDurationSeconds: 1 },
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            maxConversationDurationMessage: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoningEffort: 'none',
              toolIds: ['test-value'],
              toolIdsStrict: true,
              nativeMcpServerIds: ['test-value'],
              knowledgeBase: [
                { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
              ],
            },
          },
        },
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { source: 'unknown', version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
        toolMockConfig: {
          mockingStrategy: 'all',
          fallbackStrategy: 'call_real_tool',
          mockedToolNames: ['test-value'],
        },
        toolMockOverrides: {
          key: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      id: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: { keywords: ['test-value'] },
          turn: {
            softTimeoutConfig: {
              message: 'test-value',
              additionalSoftTimeoutMessages: ['test-value'],
            },
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            modelId: 'eleven_turbo_v2',
            voiceId: 'test-value',
            supportedVoices: [
              {
                label: 'test-value',
                voiceId: 'test-value',
                description: 'test-value',
                language: 'test-value',
                modelFamily: 'turbo',
                optimizeStreamingLatency: 0,
                stability: 0,
                speed: 0.7,
                similarityBoost: 0,
                cloneStrength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarityBoost: 1,
            cloneStrength: 1,
            pronunciationDictionaryLocators: [
              { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
            ],
          },
          conversation: { textOnly: true, maxDurationSeconds: 1 },
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            maxConversationDurationMessage: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoningEffort: 'none',
              toolIds: ['test-value'],
              toolIdsStrict: true,
              nativeMcpServerIds: ['test-value'],
              knowledgeBase: [
                { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
              ],
            },
          },
        },
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { source: 'unknown', version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
        toolMockConfig: {
          mockingStrategy: 'all',
          fallbackStrategy: 'call_real_tool',
          mockedToolNames: ['test-value'],
        },
        toolMockOverrides: {
          key: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappUserId', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: { keywords: ['test-value'] },
          turn: {
            softTimeoutConfig: {
              message: 'test-value',
              additionalSoftTimeoutMessages: ['test-value'],
            },
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            modelId: 'eleven_turbo_v2',
            voiceId: 'test-value',
            supportedVoices: [
              {
                label: 'test-value',
                voiceId: 'test-value',
                description: 'test-value',
                language: 'test-value',
                modelFamily: 'turbo',
                optimizeStreamingLatency: 0,
                stability: 0,
                speed: 0.7,
                similarityBoost: 0,
                cloneStrength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarityBoost: 1,
            cloneStrength: 1,
            pronunciationDictionaryLocators: [
              { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
            ],
          },
          conversation: { textOnly: true, maxDurationSeconds: 1 },
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            maxConversationDurationMessage: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoningEffort: 'none',
              toolIds: ['test-value'],
              toolIdsStrict: true,
              nativeMcpServerIds: ['test-value'],
              knowledgeBase: [
                { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
              ],
            },
          },
        },
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { source: 'unknown', version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
        toolMockConfig: {
          mockingStrategy: 'all',
          fallbackStrategy: 'call_real_tool',
          mockedToolNames: ['test-value'],
        },
        toolMockOverrides: {
          key: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: { keywords: ['test-value'] },
          turn: {
            softTimeoutConfig: {
              message: 'test-value',
              additionalSoftTimeoutMessages: ['test-value'],
            },
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            modelId: 'eleven_turbo_v2',
            voiceId: 'test-value',
            supportedVoices: [
              {
                label: 'test-value',
                voiceId: 'test-value',
                description: 'test-value',
                language: 'test-value',
                modelFamily: 'turbo',
                optimizeStreamingLatency: 0,
                stability: 0,
                speed: 0.7,
                similarityBoost: 0,
                cloneStrength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarityBoost: 1,
            cloneStrength: 1,
            pronunciationDictionaryLocators: [
              { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
            ],
          },
          conversation: { textOnly: true, maxDurationSeconds: 1 },
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            maxConversationDurationMessage: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoningEffort: 'none',
              toolIds: ['test-value'],
              toolIdsStrict: true,
              nativeMcpServerIds: ['test-value'],
              knowledgeBase: [
                { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
              ],
            },
          },
        },
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { source: 'unknown', version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
        toolMockConfig: {
          mockingStrategy: 'all',
          fallbackStrategy: 'call_real_tool',
          mockedToolNames: ['test-value'],
        },
        toolMockOverrides: {
          key: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      },
    } as unknown;
    expect(() => outboundCallRecipientResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
