import { describe, it, expect } from '@jest/globals';
import {
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost,
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest,
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/batchCalls/types/BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scheduledTimeUnix', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentPhoneNumberId', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappParams', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezone', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit telephonyCallConfig', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetConcurrencyLimit', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
    } as never;
    const wire =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string callName', () => {
    const value = {
      callName: 42,
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
          },
        },
      ],
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
    } as unknown;
    expect(() =>
      bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
