import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { WhatsappClient } from '../../../../../../../../src/api/resources/agents/resources/whatsapp/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WhatsappClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('outboundCall sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ success: true, message: 'test-value', conversation_id: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);
    const result = await service.outboundCall({
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      agentId: 'test-value',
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      whatsapp_phone_number_id: 'test-value',
      whatsapp_user_id: 'test-value',
      whatsapp_call_permission_request_template_name: 'test-value',
      whatsapp_call_permission_request_template_language_code: 'test-value',
      agent_id: 'test-value',
      conversation_initiation_client_data: {
        conversation_config_override: {
          asr: { keywords: ['test-value'] },
          turn: {
            soft_timeout_config: {
              message: 'test-value',
              additional_soft_timeout_messages: ['test-value'],
            },
            noisy_environment_message: 'test-value',
          },
          tts: {
            model_id: 'eleven_turbo_v2',
            voice_id: 'test-value',
            supported_voices: [
              {
                label: 'test-value',
                voice_id: 'test-value',
                description: 'test-value',
                language: 'test-value',
                model_family: 'turbo',
                optimize_streaming_latency: 0,
                stability: 0,
                speed: 0.7,
                similarity_boost: 0,
                clone_strength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarity_boost: 1,
            clone_strength: 1,
            pronunciation_dictionary_locators: [
              { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
            ],
          },
          conversation: { text_only: true, max_duration_seconds: 1 },
          agent: {
            first_message: 'test-value',
            language: 'test-value',
            max_conversation_duration_message: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoning_effort: 'none',
              tool_ids: ['test-value'],
              tool_ids_strict: true,
              native_mcp_server_ids: ['test-value'],
              knowledge_base: [
                { type: 'file', name: 'test-value', id: 'test-value', usage_mode: 'prompt' },
              ],
            },
          },
        },
        custom_llm_extra_body: { key: {} },
        user_id: 'test-value',
        source_info: { source: 'unknown', version: 'test-value' },
        branch_id: 'test-value',
        environment: 'test-value',
        starting_workflow_node_id: 'test-value',
        procedure_ids: ['test-value'],
        start_procedure_ids: ['test-value'],
        dynamic_variables: { key: {} },
      },
    });
    expect(result).toEqual({ success: true, message: 'test-value', conversationId: 'test-value' });
  });

  it('outboundCall decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.outboundCall({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        agentId: 'test-value',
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('outboundMessage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ conversation_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);
    const result = await service.outboundMessage({
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      templateName: 'test-value',
      templateLanguageCode: 'test-value',
      templateParams: [
        {
          parameters: [{ parameterName: 'test-value', type: 'text', text: 'test-value' }],
          type: 'header',
        },
      ],
      agentId: 'test-value',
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      whatsapp_phone_number_id: 'test-value',
      whatsapp_user_id: 'test-value',
      template_name: 'test-value',
      template_language_code: 'test-value',
      template_params: [
        {
          parameters: [{ parameter_name: 'test-value', type: 'text', text: 'test-value' }],
          type: 'header',
        },
      ],
      agent_id: 'test-value',
      conversation_initiation_client_data: {
        conversation_config_override: {
          asr: { keywords: ['test-value'] },
          turn: {
            soft_timeout_config: {
              message: 'test-value',
              additional_soft_timeout_messages: ['test-value'],
            },
            noisy_environment_message: 'test-value',
          },
          tts: {
            model_id: 'eleven_turbo_v2',
            voice_id: 'test-value',
            supported_voices: [
              {
                label: 'test-value',
                voice_id: 'test-value',
                description: 'test-value',
                language: 'test-value',
                model_family: 'turbo',
                optimize_streaming_latency: 0,
                stability: 0,
                speed: 0.7,
                similarity_boost: 0,
                clone_strength: 0,
              },
            ],
            stability: 1,
            speed: 1,
            similarity_boost: 1,
            clone_strength: 1,
            pronunciation_dictionary_locators: [
              { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
            ],
          },
          conversation: { text_only: true, max_duration_seconds: 1 },
          agent: {
            first_message: 'test-value',
            language: 'test-value',
            max_conversation_duration_message: 'test-value',
            prompt: {
              prompt: 'test-value',
              llm: 'gpt-4o-mini',
              reasoning_effort: 'none',
              tool_ids: ['test-value'],
              tool_ids_strict: true,
              native_mcp_server_ids: ['test-value'],
              knowledge_base: [
                { type: 'file', name: 'test-value', id: 'test-value', usage_mode: 'prompt' },
              ],
            },
          },
        },
        custom_llm_extra_body: { key: {} },
        user_id: 'test-value',
        source_info: { source: 'unknown', version: 'test-value' },
        branch_id: 'test-value',
        environment: 'test-value',
        starting_workflow_node_id: 'test-value',
        procedure_ids: ['test-value'],
        start_procedure_ids: ['test-value'],
        dynamic_variables: { key: {} },
      },
    });
    expect(result).toEqual({ conversationId: 'test-value' });
  });

  it('outboundMessage decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.outboundMessage({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        templateName: 'test-value',
        templateLanguageCode: 'test-value',
        templateParams: [
          {
            parameters: [{ parameterName: 'test-value', type: 'text', text: 'test-value' }],
            type: 'header',
          },
        ],
        agentId: 'test-value',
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
