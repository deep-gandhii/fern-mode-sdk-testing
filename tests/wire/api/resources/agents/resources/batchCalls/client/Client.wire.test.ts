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
import { BatchCallsClient } from '../../../../../../../../src/api/resources/agents/resources/batchCalls/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BatchCallsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {
                mode: 'enable',
                actions: [{ action: 'hang_up', answered_by: ['human'] }],
              },
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      call_name: 'test-value',
      agent_id: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phone_number: 'test-value',
          whatsapp_user_id: 'test-value',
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
        },
      ],
      scheduled_time_unix: 1,
      agent_phone_number_id: 'test-value',
      whatsapp_params: {
        whatsapp_phone_number_id: 'test-value',
        whatsapp_call_permission_request_template_name: 'test-value',
        whatsapp_call_permission_request_template_language_code: 'test-value',
      },
      timezone: 'test-value',
      branch_id: 'test-value',
      environment: 'test-value',
      telephony_call_config: {
        ringing_timeout_secs: 1,
        twilio_call_recording_enabled: true,
        twilio_machine_detection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answered_by: ['human'] }],
        },
      },
      target_concurrency_limit: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            batch_calls: [
              {
                id: 'test-value',
                phone_number_id: 'test-value',
                phone_provider: 'twilio',
                whatsapp_params: {
                  whatsapp_phone_number_id: 'test-value',
                  whatsapp_call_permission_request_template_name: 'test-value',
                  whatsapp_call_permission_request_template_language_code: 'test-value',
                },
                name: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                environment: 'test-value',
                created_at_unix: 1,
                scheduled_time_unix: 1,
                timezone: 'test-value',
                total_calls_dispatched: 1,
                total_calls_scheduled: 1,
                total_calls_finished: 1,
                last_updated_at_unix: 1,
                status: 'pending',
                retry_count: 1,
                telephony_call_config: {
                  ringing_timeout_secs: 1,
                  twilio_call_recording_enabled: true,
                  twilio_machine_detection: {
                    mode: 'enable',
                    actions: [{ action: 'hang_up', answered_by: ['human'] }],
                  },
                },
                target_concurrency_limit: 1,
                agent_name: 'test-value',
                branch_name: 'test-value',
              },
            ],
            next_doc: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('limit')).toBe('1');
    expect(parsedUrl.searchParams.get('last_doc')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(result).toEqual({
      batchCalls: [
        {
          id: 'test-value',
          phoneNumberId: 'test-value',
          phoneProvider: 'twilio',
          whatsappParams: {
            whatsappPhoneNumberId: 'test-value',
            whatsappCallPermissionRequestTemplateName: 'test-value',
            whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
          },
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          environment: 'test-value',
          createdAtUnix: 1,
          scheduledTimeUnix: 1,
          timezone: 'test-value',
          totalCallsDispatched: 1,
          totalCallsScheduled: 1,
          totalCallsFinished: 1,
          lastUpdatedAtUnix: 1,
          status: 'pending',
          retryCount: 1,
          telephonyCallConfig: {
            ringingTimeoutSecs: 1,
            twilioCallRecordingEnabled: true,
            twilioMachineDetection: {
              mode: 'enable',
              actions: [{ action: 'hang_up', answeredBy: ['human'] }],
            },
          },
          targetConcurrencyLimit: 1,
          agentName: 'test-value',
          branchName: 'test-value',
        },
      ],
      nextDoc: 'test-value',
      hasMore: true,
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {
                mode: 'enable',
                actions: [{ action: 'hang_up', answered_by: ['human'] }],
              },
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
            recipients: [
              {
                id: 'test-value',
                phone_number: 'test-value',
                whatsapp_user_id: 'test-value',
                status: 'pending',
                created_at_unix: 1,
                updated_at_unix: 1,
                conversation_id: 'test-value',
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
                          {
                            type: 'file',
                            name: 'test-value',
                            id: 'test-value',
                            usage_mode: 'prompt',
                          },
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
                  tool_mock_config: {
                    mocking_strategy: 'all',
                    fallback_strategy: 'call_real_tool',
                    mocked_tool_names: ['test-value'],
                  },
                  tool_mock_overrides: {
                    key: [
                      {
                        parameter_conditions: [
                          { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
                        ],
                        mock_result: 'test-value',
                        is_error: true,
                      },
                    ],
                  },
                },
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
      recipients: [
        {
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
        },
      ],
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 204 });
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('cancel sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {
                mode: 'enable',
                actions: [{ action: 'hang_up', answered_by: ['human'] }],
              },
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.cancel('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
    });
  });

  it('cancel decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.cancel('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('retry sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {
                mode: 'enable',
                actions: [{ action: 'hang_up', answered_by: ['human'] }],
              },
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.retry('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {
          mode: 'enable',
          actions: [{ action: 'hang_up', answeredBy: ['human'] }],
        },
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
    });
  });

  it('retry decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.retry('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
