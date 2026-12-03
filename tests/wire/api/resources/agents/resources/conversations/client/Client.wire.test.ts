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
import { ConversationsClient } from '../../../../../../../../src/api/resources/agents/resources/conversations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ConversationsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('getSignedUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ signed_url: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSignedUrl({
      agentId: 'test-value',
      includeConversationId: true,
      branchId: 'test-value',
      versionId: 'test-value',
      environment: 'test-value',
      debugEventsRequest: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_conversation_id')).toBe('true');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(parsedUrl.searchParams.get('debug_events_request')).toBe('true');
    expect(result).toEqual({ signedUrl: 'test-value' });
  });

  it('getSignedUrl decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getSignedUrl({
        agentId: 'test-value',
        includeConversationId: true,
        branchId: 'test-value',
        versionId: 'test-value',
        environment: 'test-value',
        debugEventsRequest: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('getWebrtcToken sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ token: 'test-value', conversation_id: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getWebrtcToken({
      agentId: 'test-value',
      participantName: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      environment: 'test-value',
      debugEventsRequest: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('participant_name')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(parsedUrl.searchParams.get('debug_events_request')).toBe('true');
    expect(result).toEqual({ token: 'test-value', conversationId: 'test-value' });
  });

  it('getWebrtcToken decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getWebrtcToken({
        agentId: 'test-value',
        participantName: 'test-value',
        branchId: 'test-value',
        versionId: 'test-value',
        environment: 'test-value',
        debugEventsRequest: true,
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
            conversations: [
              {
                agent_id: 'test-value',
                branch_id: 'test-value',
                version_id: 'test-value',
                agent_name: 'test-value',
                conversation_id: 'test-value',
                start_time_unix_secs: 1,
                call_duration_secs: 1,
                cost: 1,
                cost_fiat: 1,
                message_count: 1,
                user_message_count: 1,
                agent_message_count: 1,
                status: 'initiated',
                termination_reason: 'test-value',
                call_successful: 'success',
                call_success_score: 1,
                transcript_summary: 'test-value',
                call_summary_title: 'test-value',
                main_language: 'test-value',
                conversation_initiation_source: 'unknown',
                tool_names: ['test-value'],
                direction: 'inbound',
                rating: 1,
                sentiment_analysis: {
                  overall_label: 'positive',
                  overall_sentiment_score: -1,
                  overall_frustration_score: 0,
                  min_user_sentiment_score: -1,
                  max_user_frustration_score: 0,
                  num_scored_user_turns: 0,
                },
                data_collection_results: { key: {} },
                evaluation_criteria_results: { key: { result: 'success', score: 1, max_score: 1 } },
                tag_ids: ['test-value'],
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      agentId: 'test-value',
      visitedAgentIds: [],
      visitedAgentBranchIds: [],
      triggeredProcedureIds: [],
      callSuccessful: 'success',
      callStartBeforeUnix: 1,
      callStartAfterUnix: 1,
      callDurationMinSecs: 1,
      callDurationMaxSecs: 1,
      ratingMax: 1,
      ratingMin: 1,
      hasFeedbackComment: true,
      userId: 'test-value',
      evaluationParams: [],
      dataCollectionParams: [],
      dynamicVariableParams: [],
      dataCollectionFilter: 'test-value',
      dynamicVariableFilter: 'test-value',
      dataCollectionIds: [],
      evaluationCriteriaIds: [],
      toolNames: [],
      toolNamesSuccessful: [],
      toolNamesErrored: [],
      toolIds: [],
      toolIdsSuccessful: [],
      toolIdsErrored: [],
      includeInvalidToolCalls: true,
      mainLanguages: [],
      phoneNumberIds: [],
      whatsappPhoneNumberIds: [],
      pageSize: 1,
      summaryMode: 'exclude',
      search: 'test-value',
      conversationInitiationSource: 'unknown',
      textOnly: true,
      conversationProductType: 'agents',
      branchId: 'test-value',
      versionId: 'test-value',
      parentConversationId: 'test-value',
      topicIds: [],
      excludeStatuses: [],
      tagIds: [],
      workflowNodeEnteredId: 'test-value',
      terminationReasons: [],
      guardrailTypes: [],
      customGuardrailNames: [],
      sortDirection: 'asc',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    // 'visited_agent_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('visited_agent_ids')).toBe(false);
    // 'visited_agent_branch_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('visited_agent_branch_ids')).toBe(false);
    // 'triggered_procedure_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('triggered_procedure_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('call_successful')).toBe('success');
    expect(parsedUrl.searchParams.get('call_start_before_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_start_after_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_duration_min_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('call_duration_max_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('rating_max')).toBe('1');
    expect(parsedUrl.searchParams.get('rating_min')).toBe('1');
    expect(parsedUrl.searchParams.get('has_feedback_comment')).toBe('true');
    expect(parsedUrl.searchParams.get('user_id')).toBe('test-value');
    // 'evaluation_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('evaluation_params')).toBe(false);
    // 'data_collection_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('data_collection_params')).toBe(false);
    // 'dynamic_variable_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('dynamic_variable_params')).toBe(false);
    expect(parsedUrl.searchParams.get('data_collection_filter')).toBe('test-value');
    expect(parsedUrl.searchParams.get('dynamic_variable_filter')).toBe('test-value');
    // 'data_collection_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('data_collection_ids')).toBe(false);
    // 'evaluation_criteria_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('evaluation_criteria_ids')).toBe(false);
    // 'tool_names' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names')).toBe(false);
    // 'tool_names_successful' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names_successful')).toBe(false);
    // 'tool_names_errored' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names_errored')).toBe(false);
    // 'tool_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids')).toBe(false);
    // 'tool_ids_successful' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids_successful')).toBe(false);
    // 'tool_ids_errored' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids_errored')).toBe(false);
    expect(parsedUrl.searchParams.get('include_invalid_tool_calls')).toBe('true');
    // 'main_languages' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('main_languages')).toBe(false);
    // 'phone_number_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('phone_number_ids')).toBe(false);
    // 'whatsapp_phone_number_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('whatsapp_phone_number_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('summary_mode')).toBe('exclude');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('conversation_initiation_source')).toBe('unknown');
    expect(parsedUrl.searchParams.get('text_only')).toBe('true');
    expect(parsedUrl.searchParams.get('conversation_product_type')).toBe('agents');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('parent_conversation_id')).toBe('test-value');
    // 'topic_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('topic_ids')).toBe(false);
    // 'exclude_statuses' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('exclude_statuses')).toBe(false);
    // 'tag_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tag_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('workflow_node_entered_id')).toBe('test-value');
    // 'termination_reasons' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('termination_reasons')).toBe(false);
    // 'guardrail_types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('guardrail_types')).toBe(false);
    // 'custom_guardrail_names' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('custom_guardrail_names')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(result).toEqual({
      conversations: [
        {
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          agentName: 'test-value',
          conversationId: 'test-value',
          startTimeUnixSecs: 1,
          callDurationSecs: 1,
          cost: 1,
          costFiat: 1,
          messageCount: 1,
          userMessageCount: 1,
          agentMessageCount: 1,
          status: 'initiated',
          terminationReason: 'test-value',
          callSuccessful: 'success',
          callSuccessScore: 1,
          transcriptSummary: 'test-value',
          callSummaryTitle: 'test-value',
          mainLanguage: 'test-value',
          conversationInitiationSource: 'unknown',
          toolNames: ['test-value'],
          direction: 'inbound',
          rating: 1,
          sentimentAnalysis: {
            overallLabel: 'positive',
            overallSentimentScore: -1,
            overallFrustrationScore: 0,
            minUserSentimentScore: -1,
            maxUserFrustrationScore: 0,
            numScoredUserTurns: 0,
          },
          dataCollectionResults: { key: {} },
          evaluationCriteriaResults: { key: { result: 'success', score: 1, maxScore: 1 } },
          tagIds: ['test-value'],
        },
      ],
      nextCursor: 'test-value',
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        agentId: 'test-value',
        visitedAgentIds: [],
        visitedAgentBranchIds: [],
        triggeredProcedureIds: [],
        callSuccessful: 'success',
        callStartBeforeUnix: 1,
        callStartAfterUnix: 1,
        callDurationMinSecs: 1,
        callDurationMaxSecs: 1,
        ratingMax: 1,
        ratingMin: 1,
        hasFeedbackComment: true,
        userId: 'test-value',
        evaluationParams: [],
        dataCollectionParams: [],
        dynamicVariableParams: [],
        dataCollectionFilter: 'test-value',
        dynamicVariableFilter: 'test-value',
        dataCollectionIds: [],
        evaluationCriteriaIds: [],
        toolNames: [],
        toolNamesSuccessful: [],
        toolNamesErrored: [],
        toolIds: [],
        toolIdsSuccessful: [],
        toolIdsErrored: [],
        includeInvalidToolCalls: true,
        mainLanguages: [],
        phoneNumberIds: [],
        whatsappPhoneNumberIds: [],
        pageSize: 1,
        summaryMode: 'exclude',
        search: 'test-value',
        conversationInitiationSource: 'unknown',
        textOnly: true,
        conversationProductType: 'agents',
        branchId: 'test-value',
        versionId: 'test-value',
        parentConversationId: 'test-value',
        topicIds: [],
        excludeStatuses: [],
        tagIds: [],
        workflowNodeEnteredId: 'test-value',
        terminationReasons: [],
        guardrailTypes: [],
        customGuardrailNames: [],
        sortDirection: 'asc',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('create sends the real wire request and decodes the response', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      agent: {
        type: 'persisted',
        agentId: 'test-value',
        branchId: 'test-value',
        overrides: {
          prompt: 'test-value',
          llm: 'gpt-4o-mini',
          language: 'test-value',
          toolIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          knowledgeBaseIds: ['test-value'],
          procedureIds: ['test-value'],
          customLlmExtraBody: { key: {} },
        },
      },
      environment: 'test-value',
      userId: 'test-value',
      dynamicVariables: { key: {} },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      agent: {
        type: 'persisted',
        agent_id: 'test-value',
        branch_id: 'test-value',
        overrides: {
          prompt: 'test-value',
          llm: 'gpt-4o-mini',
          language: 'test-value',
          tool_ids: ['test-value'],
          native_mcp_server_ids: ['test-value'],
          knowledge_base_ids: ['test-value'],
          procedure_ids: ['test-value'],
          custom_llm_extra_body: { key: {} },
        },
      },
      environment: 'test-value',
      user_id: 'test-value',
      dynamic_variables: { key: {} },
    });
    expect(result).toEqual({ conversationId: 'test-value' });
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        agent: {
          type: 'persisted',
          agentId: 'test-value',
          branchId: 'test-value',
          overrides: {
            prompt: 'test-value',
            llm: 'gpt-4o-mini',
            language: 'test-value',
            toolIds: ['test-value'],
            nativeMcpServerIds: ['test-value'],
            knowledgeBaseIds: ['test-value'],
            procedureIds: ['test-value'],
            customLlmExtraBody: { key: {} },
          },
        },
        environment: 'test-value',
        userId: 'test-value',
        dynamicVariables: { key: {} },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('resolve sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agent_id: 'test-value',
            agent_name: 'test-value',
            conversation_product: 'test-value',
            status: 'initiated',
            user_id: 'test-value',
            branch_id: 'test-value',
            version_id: 'test-value',
            metadata: {
              start_time_unix_secs: 1,
              accepted_time_unix_secs: 1,
              call_duration_secs: 1,
              queue_wait_secs: 1,
              cost: 1,
              deletion_settings: {
                deletion_time_unix_secs: 1,
                deleted_logs_at_time_unix_secs: 1,
                deleted_audio_at_time_unix_secs: 1,
                deleted_transcript_at_time_unix_secs: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
              },
              feedback: {
                type: 'thumbs',
                overall_score: 'like',
                likes: 1,
                dislikes: 1,
                rating: 1,
                comment: 'test-value',
              },
              authorization_method: 'invalid',
              charging: {
                dev_discount: true,
                is_burst: true,
                tier: 'test-value',
                llm_usage: {
                  irreversible_generation: {
                    model_usage: {
                      key: {
                        input: { tokens: 1, price: 1 },
                        input_cache_read: { tokens: 1, price: 1 },
                        input_cache_write: { tokens: 1, price: 1 },
                        output_total: { tokens: 1, price: 1 },
                        output_total_reasoning_portion: { tokens: 1, price: 1 },
                      },
                    },
                  },
                  initiated_generation: {
                    model_usage: {
                      key: {
                        input: { tokens: 1, price: 1 },
                        input_cache_read: { tokens: 1, price: 1 },
                        input_cache_write: { tokens: 1, price: 1 },
                        output_total: { tokens: 1, price: 1 },
                        output_total_reasoning_portion: { tokens: 1, price: 1 },
                      },
                    },
                  },
                },
                llm_price: 1,
                llm_charge: 1,
                call_charge: 1,
                platform_charge: 1,
                platform_usage: { category_usage: { key: { credits: 1, price: 1, quantity: 1 } } },
                platform_price: 1,
                free_minutes_consumed: 1,
                free_llm_dollars_consumed: 1,
                tts_usage: {
                  primary_tts_model: 'test-value',
                  total_audio_output_seconds: 1,
                  total_characters: 1,
                  per_voice_usage: [{ voice_id: 'test-value', audio_output_seconds: 1 }],
                },
                asr_usage: {
                  asr_model: 'test-value',
                  total_transcription_calls: 1,
                  total_audio_input_seconds: 1,
                },
                analysis: {
                  total: {
                    price: 1,
                    charge: 1,
                    runs: 1,
                    price_per_feature: { key: 1 },
                    charge_per_feature: { key: 1 },
                  },
                  last_run: {
                    price: 1,
                    charge: 1,
                    price_per_feature: { key: 1 },
                    charge_per_feature: { key: 1 },
                  },
                },
                voice_surcharge_charge: 1,
              },
              phone_call: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                agent_number: 'test-value',
                external_number: 'test-value',
                call_result: 'answered',
                type: 'twilio',
                stream_sid: 'test-value',
                call_sid: 'test-value',
              },
              batch_call: {
                batch_call_id: 'test-value',
                batch_call_recipient_id: 'test-value',
                campaign: {
                  campaign_id: 'test-value',
                  campaign_lead_id: 'test-value',
                  cold_attempt: 1,
                  conversation_type: 'initial',
                },
              },
              termination_reason: 'test-value',
              error: { code: 1, reason: 'test-value' },
              warnings: ['test-value'],
              main_language: 'test-value',
              rag_usage: { usage_count: 1, embedding_model: 'test-value' },
              text_only: true,
              features_usage: {
                language_detection: { enabled: true, used: true },
                transfer_to_agent: { enabled: true, used: true },
                transfer_to_number: { enabled: true, used: true },
                multivoice: { enabled: true, used: true },
                dtmf_tones: { enabled: true, used: true },
                external_mcp_servers: { enabled: true, used: true },
                pii_zrm_workspace: true,
                pii_zrm_agent: true,
                tool_dynamic_variable_updates: { enabled: true, used: true },
                is_livekit: true,
                voicemail_detection: { enabled: true, used: true },
                dtmf_input: { enabled: true, used: true },
                workflow: {
                  enabled: true,
                  tool_node: { enabled: true, used: true },
                  standalone_agent_node: { enabled: true, used: true },
                  phone_number_node: { enabled: true, used: true },
                  end_node: { enabled: true, used: true },
                  override_agent_node: { enabled: true, used: true },
                },
                agent_testing: {
                  enabled: true,
                  tests_ran_after_last_modification: true,
                  tests_ran_in_last_7_days: true,
                },
                versioning: { enabled: true, used: true },
                file_input: { enabled: true, used: true },
                freeform_procedure: { enabled: true, used: true },
                structured_procedure: { enabled: true, used: true },
              },
              eleven_assistant: { is_eleven_assistant: true },
              initiator_id: 'test-value',
              conversation_initiation_source: 'unknown',
              conversation_initiation_source_version: 'test-value',
              timezone: 'test-value',
              async_metadata: {
                delivery_status: 'pending',
                delivery_timestamp: 1,
                delivery_error: 'test-value',
                external_system: 'test-value',
                external_id: 'test-value',
                external_link: 'test-value',
                retry_count: 1,
                last_retry_timestamp: 1,
                last_processed_external_message_id: 'test-value',
                integration_trigger_id: 'test-value',
                platform_metadata: {
                  thread_id: 'test-value',
                  workspace_id: 'test-value',
                  conversation_initiation_source: 'plain_integration',
                },
              },
              whatsapp: {
                direction: 'inbound',
                whatsapp_phone_number_id: 'test-value',
                whatsapp_user_id: 'test-value',
                awaiting_first_user_message: true,
                recipient: { phone: 'test-value', bsuid: 'test-value' },
                call_permission_request: {
                  state: 'blocked',
                  requested_at_unix: 1,
                  responded_at_unix: 1,
                  permanent: true,
                  granted_by_user_call: true,
                },
                call_result: 'answered',
                opening_message: {
                  template_name: 'test-value',
                  wamid: 'test-value',
                  sent_at_unix: 1,
                  delivered_at_unix: 1,
                  read_at_unix: 1,
                  replied_at_unix: 1,
                  failed_at_unix: 1,
                  error_code: 'test-value',
                  pricing_category: 'test-value',
                  billable: true,
                },
              },
              sms: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                sms_user_phone_number: 'test-value',
                agent_phone_number: 'test-value',
              },
              agent_created_from: 'cli',
              agent_last_updated_from: 'cli',
              voice_rewards: [{ voice_id: 'test-value', reward_usd_cents: 1 }],
              cost_fiat: 1,
            },
            analysis: {
              evaluation_criteria_results: {
                key: {
                  criteria_id: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  scoring_mode: 'binary',
                  score: 1,
                  max_score: 1,
                },
              },
              data_collection_results: {
                key: {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  json_schema: {
                    type: 'boolean',
                    description: 'test-value',
                    enum: ['test-value'],
                    is_system_provided: true,
                    dynamic_variable: 'test-value',
                    allowed_values: { dynamic_variable: 'test-value' },
                    allowed_values_dynamic_variable: 'test-value',
                    constant_value: 'test-value',
                    is_omitted: true,
                  },
                  rationale: 'test-value',
                },
              },
              evaluation_criteria_results_list: [
                {
                  criteria_id: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  scoring_mode: 'binary',
                  score: 1,
                  max_score: 1,
                },
              ],
              data_collection_results_list: [
                {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  json_schema: {
                    type: 'boolean',
                    description: 'test-value',
                    enum: ['test-value'],
                    is_system_provided: true,
                    dynamic_variable: 'test-value',
                    allowed_values: { dynamic_variable: 'test-value' },
                    allowed_values_dynamic_variable: 'test-value',
                    constant_value: 'test-value',
                    is_omitted: true,
                  },
                  rationale: 'test-value',
                },
              ],
              call_successful: 'success',
              call_success_score: 1,
              transcript_summary: 'test-value',
              call_summary_title: 'test-value',
              scoped: [
                {
                  scope: 'conversation',
                  source_agent_id: 'test-value',
                  source_branch_id: 'test-value',
                  evaluation_criteria_results: {
                    key: {
                      criteria_id: 'test-value',
                      result: 'success',
                      rationale: 'test-value',
                      scoring_mode: 'binary',
                      score: 1,
                      max_score: 1,
                    },
                  },
                  data_collection_results: {
                    key: {
                      data_collection_id: 'test-value',
                      name: 'test-value',
                      value: {},
                      json_schema: {
                        type: 'boolean',
                        description: 'test-value',
                        enum: ['test-value'],
                        is_system_provided: true,
                        dynamic_variable: 'test-value',
                        allowed_values: { dynamic_variable: 'test-value' },
                        allowed_values_dynamic_variable: 'test-value',
                        constant_value: 'test-value',
                        is_omitted: true,
                      },
                      rationale: 'test-value',
                    },
                  },
                  successful: 'success',
                  success_score: 1,
                },
              ],
            },
            user_message_count: 1,
            agent_message_count: 1,
            visited_agents: [{ agent_id: 'test-value', branch_id: 'test-value' }],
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
            environment: 'test-value',
            conversation_id: 'test-value',
            has_audio: true,
            has_user_audio: true,
            has_response_audio: true,
            has_auxiliary_audio: true,
            transcript: [
              {
                role: 'user',
                agent_metadata: {
                  agent_id: 'test-value',
                  branch_id: 'test-value',
                  workflow_node_id: 'test-value',
                  version_id: 'test-value',
                },
                message: 'test-value',
                multivoice_message: {
                  parts: [{ text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 }],
                },
                tool_calls: [
                  {
                    type: 'system',
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    params_as_json: 'test-value',
                    tool_has_been_called: true,
                    tool_details: {
                      type: 'webhook',
                      method: 'test-value',
                      url: 'test-value',
                      headers: { key: 'test-value' },
                      path_params: { key: 'test-value' },
                      query_params: { key: 'test-value' },
                      body: 'test-value',
                    },
                  },
                ],
                tool_results: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    result_value: 'test-value',
                    is_error: true,
                    is_blocked: true,
                    tool_has_been_called: true,
                    tool_latency_secs: 1,
                    error_type: 'test-value',
                    raw_error_message: 'test-value',
                    dynamic_variable_updates: [
                      {
                        variable_name: 'test-value',
                        old_value: 'test-value',
                        new_value: 'test-value',
                        updated_at: 1,
                        tool_name: 'test-value',
                        tool_request_id: 'test-value',
                      },
                    ],
                    type: 'client',
                  },
                ],
                feedback: { score: 'like', time_in_call_secs: 1 },
                llm_override: 'test-value',
                producing_llm: 'test-value',
                time_in_call_secs: 1,
                conversation_turn_metrics: {
                  metrics: { key: { elapsed_time: 1 } },
                  convai_asr_provider: 'test-value',
                  convai_tts_model: 'test-value',
                  convai_tts_cascade: 'test-value',
                  voice_id: 'test-value',
                },
                rag_retrieval_info: {
                  chunks: [
                    { document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 },
                  ],
                  embedding_model: 'e5_mistral_7b_instruct',
                  retrieval_query: 'test-value',
                  rag_latency_secs: 1,
                  used_chunk_ids: ['test-value'],
                },
                llm_usage: {
                  model_usage: {
                    key: {
                      input: { tokens: 1, price: 1 },
                      input_cache_read: { tokens: 1, price: 1 },
                      input_cache_write: { tokens: 1, price: 1 },
                      output_total: { tokens: 1, price: 1 },
                      output_total_reasoning_portion: { tokens: 1, price: 1 },
                    },
                  },
                },
                interrupted: true,
                ignored_as_backchannel: true,
                platform_event: 'user_turn_timeout',
                original_message: 'test-value',
                reasoning: [{ summary: 'test-value', provider_redact: true }],
                source_medium: 'audio',
                source_event_id: 1,
                used_static_kb_document_ids: ['test-value'],
                user_identifier: 'test-value',
                id: 'test-value',
                created_at_unix_ms: 1,
                triggered_guardrails: [
                  {
                    guardrail_type: 'custom',
                    guardrail_name: 'test-value',
                    execution_mode: 'streaming',
                    guardrail_details: { rationale: 'test-value', type: 'llm' },
                  },
                ],
                file_input: {
                  file_id: 'test-value',
                  original_filename: 'test-value',
                  mime_type: 'test-value',
                  file_url: 'test-value',
                },
                file_inputs: [
                  {
                    file_id: 'test-value',
                    original_filename: 'test-value',
                    mime_type: 'test-value',
                    file_url: 'test-value',
                  },
                ],
                contextual_update_info: { context_id: 'test-value', is_superseded: true },
                reasoned: true,
              },
            ],
            tag_ids: ['test-value'],
            otlp_traces: { key: {} },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.resolve({ agentId: 'test-value', reference: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('reference')).toBe('test-value');
    expect(result).toEqual({
      agentId: 'test-value',
      agentName: 'test-value',
      conversationProduct: 'test-value',
      status: 'initiated',
      userId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      metadata: {
        startTimeUnixSecs: 1,
        acceptedTimeUnixSecs: 1,
        callDurationSecs: 1,
        queueWaitSecs: 1,
        cost: 1,
        deletionSettings: {
          deletionTimeUnixSecs: 1,
          deletedLogsAtTimeUnixSecs: 1,
          deletedAudioAtTimeUnixSecs: 1,
          deletedTranscriptAtTimeUnixSecs: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
        },
        feedback: {
          type: 'thumbs',
          overallScore: 'like',
          likes: 1,
          dislikes: 1,
          rating: 1,
          comment: 'test-value',
        },
        authorizationMethod: 'invalid',
        charging: {
          devDiscount: true,
          isBurst: true,
          tier: 'test-value',
          llmUsage: {
            irreversibleGeneration: {
              modelUsage: {
                key: {
                  input: { tokens: 1, price: 1 },
                  inputCacheRead: { tokens: 1, price: 1 },
                  inputCacheWrite: { tokens: 1, price: 1 },
                  outputTotal: { tokens: 1, price: 1 },
                  outputTotalReasoningPortion: { tokens: 1, price: 1 },
                },
              },
            },
            initiatedGeneration: {
              modelUsage: {
                key: {
                  input: { tokens: 1, price: 1 },
                  inputCacheRead: { tokens: 1, price: 1 },
                  inputCacheWrite: { tokens: 1, price: 1 },
                  outputTotal: { tokens: 1, price: 1 },
                  outputTotalReasoningPortion: { tokens: 1, price: 1 },
                },
              },
            },
          },
          llmPrice: 1,
          llmCharge: 1,
          callCharge: 1,
          platformCharge: 1,
          platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
          platformPrice: 1,
          freeMinutesConsumed: 1,
          freeLlmDollarsConsumed: 1,
          ttsUsage: {
            primaryTtsModel: 'test-value',
            totalAudioOutputSeconds: 1,
            totalCharacters: 1,
            perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
          },
          asrUsage: {
            asrModel: 'test-value',
            totalTranscriptionCalls: 1,
            totalAudioInputSeconds: 1,
          },
          analysis: {
            total: {
              price: 1,
              charge: 1,
              runs: 1,
              pricePerFeature: { key: 1 },
              chargePerFeature: { key: 1 },
            },
            lastRun: {
              price: 1,
              charge: 1,
              pricePerFeature: { key: 1 },
              chargePerFeature: { key: 1 },
            },
          },
          voiceSurchargeCharge: 1,
        },
        phoneCall: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          agentNumber: 'test-value',
          externalNumber: 'test-value',
          callResult: 'answered',
          type: 'twilio',
          streamSid: 'test-value',
          callSid: 'test-value',
        },
        batchCall: {
          batchCallId: 'test-value',
          batchCallRecipientId: 'test-value',
          campaign: {
            campaignId: 'test-value',
            campaignLeadId: 'test-value',
            coldAttempt: 1,
            conversationType: 'initial',
          },
        },
        terminationReason: 'test-value',
        error: { code: 1, reason: 'test-value' },
        warnings: ['test-value'],
        mainLanguage: 'test-value',
        ragUsage: { usageCount: 1, embeddingModel: 'test-value' },
        textOnly: true,
        featuresUsage: {
          languageDetection: { enabled: true, used: true },
          transferToAgent: { enabled: true, used: true },
          transferToNumber: { enabled: true, used: true },
          multivoice: { enabled: true, used: true },
          dtmfTones: { enabled: true, used: true },
          externalMcpServers: { enabled: true, used: true },
          piiZrmWorkspace: true,
          piiZrmAgent: true,
          toolDynamicVariableUpdates: { enabled: true, used: true },
          isLivekit: true,
          voicemailDetection: { enabled: true, used: true },
          dtmfInput: { enabled: true, used: true },
          workflow: {
            enabled: true,
            toolNode: { enabled: true, used: true },
            standaloneAgentNode: { enabled: true, used: true },
            phoneNumberNode: { enabled: true, used: true },
            endNode: { enabled: true, used: true },
            overrideAgentNode: { enabled: true, used: true },
          },
          agentTesting: {
            enabled: true,
            testsRanAfterLastModification: true,
            testsRanInLast7Days: true,
          },
          versioning: { enabled: true, used: true },
          fileInput: { enabled: true, used: true },
          freeformProcedure: { enabled: true, used: true },
          structuredProcedure: { enabled: true, used: true },
        },
        elevenAssistant: { isElevenAssistant: true },
        initiatorId: 'test-value',
        conversationInitiationSource: 'unknown',
        conversationInitiationSourceVersion: 'test-value',
        timezone: 'test-value',
        asyncMetadata: {
          deliveryStatus: 'pending',
          deliveryTimestamp: 1,
          deliveryError: 'test-value',
          externalSystem: 'test-value',
          externalId: 'test-value',
          externalLink: 'test-value',
          retryCount: 1,
          lastRetryTimestamp: 1,
          lastProcessedExternalMessageId: 'test-value',
          integrationTriggerId: 'test-value',
          platformMetadata: {
            threadId: 'test-value',
            workspaceId: 'test-value',
            conversationInitiationSource: 'plain_integration',
          },
        },
        whatsapp: {
          direction: 'inbound',
          whatsappPhoneNumberId: 'test-value',
          whatsappUserId: 'test-value',
          awaitingFirstUserMessage: true,
          recipient: { phone: 'test-value', bsuid: 'test-value' },
          callPermissionRequest: {
            state: 'blocked',
            requestedAtUnix: 1,
            respondedAtUnix: 1,
            permanent: true,
            grantedByUserCall: true,
          },
          callResult: 'answered',
          openingMessage: {
            templateName: 'test-value',
            wamid: 'test-value',
            sentAtUnix: 1,
            deliveredAtUnix: 1,
            readAtUnix: 1,
            repliedAtUnix: 1,
            failedAtUnix: 1,
            errorCode: 'test-value',
            pricingCategory: 'test-value',
            billable: true,
          },
        },
        sms: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          smsUserPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
        },
        agentCreatedFrom: 'cli',
        agentLastUpdatedFrom: 'cli',
        voiceRewards: [{ voiceId: 'test-value', rewardUsdCents: 1 }],
        costFiat: 1,
      },
      analysis: {
        evaluationCriteriaResults: {
          key: {
            criteriaId: 'test-value',
            result: 'success',
            rationale: 'test-value',
            scoringMode: 'binary',
            score: 1,
            maxScore: 1,
          },
        },
        dataCollectionResults: {
          key: {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            jsonSchema: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValues: { dynamicVariable: 'test-value' },
              allowedValuesDynamicVariable: 'test-value',
              constantValue: 'test-value',
              isOmitted: true,
            },
            rationale: 'test-value',
          },
        },
        evaluationCriteriaResultsList: [
          {
            criteriaId: 'test-value',
            result: 'success',
            rationale: 'test-value',
            scoringMode: 'binary',
            score: 1,
            maxScore: 1,
          },
        ],
        dataCollectionResultsList: [
          {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            jsonSchema: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValues: { dynamicVariable: 'test-value' },
              allowedValuesDynamicVariable: 'test-value',
              constantValue: 'test-value',
              isOmitted: true,
            },
            rationale: 'test-value',
          },
        ],
        callSuccessful: 'success',
        callSuccessScore: 1,
        transcriptSummary: 'test-value',
        callSummaryTitle: 'test-value',
        scoped: [
          {
            scope: 'conversation',
            sourceAgentId: 'test-value',
            sourceBranchId: 'test-value',
            evaluationCriteriaResults: {
              key: {
                criteriaId: 'test-value',
                result: 'success',
                rationale: 'test-value',
                scoringMode: 'binary',
                score: 1,
                maxScore: 1,
              },
            },
            dataCollectionResults: {
              key: {
                dataCollectionId: 'test-value',
                name: 'test-value',
                value: {},
                jsonSchema: {
                  type: 'boolean',
                  description: 'test-value',
                  enum: ['test-value'],
                  isSystemProvided: true,
                  dynamicVariable: 'test-value',
                  allowedValues: { dynamicVariable: 'test-value' },
                  allowedValuesDynamicVariable: 'test-value',
                  constantValue: 'test-value',
                  isOmitted: true,
                },
                rationale: 'test-value',
              },
            },
            successful: 'success',
            successScore: 1,
          },
        ],
      },
      userMessageCount: 1,
      agentMessageCount: 1,
      visitedAgents: [{ agentId: 'test-value', branchId: 'test-value' }],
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
      environment: 'test-value',
      conversationId: 'test-value',
      hasAudio: true,
      hasUserAudio: true,
      hasResponseAudio: true,
      hasAuxiliaryAudio: true,
      transcript: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              type: 'system',
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
              toolDetails: {
                type: 'webhook',
                method: 'test-value',
                url: 'test-value',
                headers: { key: 'test-value' },
                pathParams: { key: 'test-value' },
                queryParams: { key: 'test-value' },
                body: 'test-value',
              },
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
              dynamicVariableUpdates: [
                {
                  variableName: 'test-value',
                  oldValue: 'test-value',
                  newValue: 'test-value',
                  updatedAt: 1,
                  toolName: 'test-value',
                  toolRequestId: 'test-value',
                },
              ],
              type: 'client',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            metrics: { key: { elapsedTime: 1 } },
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {
            modelUsage: {
              key: {
                input: { tokens: 1, price: 1 },
                inputCacheRead: { tokens: 1, price: 1 },
                inputCacheWrite: { tokens: 1, price: 1 },
                outputTotal: { tokens: 1, price: 1 },
                outputTotalReasoningPortion: { tokens: 1, price: 1 },
              },
            },
          },
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [
            {
              guardrailType: 'custom',
              guardrailName: 'test-value',
              executionMode: 'streaming',
              guardrailDetails: { rationale: 'test-value', type: 'llm' },
            },
          ],
          fileInput: {
            fileId: 'test-value',
            originalFilename: 'test-value',
            mimeType: 'test-value',
            fileUrl: 'test-value',
          },
          fileInputs: [
            {
              fileId: 'test-value',
              originalFilename: 'test-value',
              mimeType: 'test-value',
              fileUrl: 'test-value',
            },
          ],
          contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
          reasoned: true,
        },
      ],
      tagIds: ['test-value'],
      otlpTraces: { key: {} },
    });
  });

  it('resolve decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.resolve({ agentId: 'test-value', reference: 'test-value' }),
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
            agent_id: 'test-value',
            agent_name: 'test-value',
            conversation_product: 'test-value',
            status: 'initiated',
            user_id: 'test-value',
            branch_id: 'test-value',
            version_id: 'test-value',
            metadata: {
              start_time_unix_secs: 1,
              accepted_time_unix_secs: 1,
              call_duration_secs: 1,
              queue_wait_secs: 1,
              cost: 1,
              deletion_settings: {
                deletion_time_unix_secs: 1,
                deleted_logs_at_time_unix_secs: 1,
                deleted_audio_at_time_unix_secs: 1,
                deleted_transcript_at_time_unix_secs: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
              },
              feedback: {
                type: 'thumbs',
                overall_score: 'like',
                likes: 1,
                dislikes: 1,
                rating: 1,
                comment: 'test-value',
              },
              authorization_method: 'invalid',
              charging: {
                dev_discount: true,
                is_burst: true,
                tier: 'test-value',
                llm_usage: {
                  irreversible_generation: {
                    model_usage: {
                      key: {
                        input: { tokens: 1, price: 1 },
                        input_cache_read: { tokens: 1, price: 1 },
                        input_cache_write: { tokens: 1, price: 1 },
                        output_total: { tokens: 1, price: 1 },
                        output_total_reasoning_portion: { tokens: 1, price: 1 },
                      },
                    },
                  },
                  initiated_generation: {
                    model_usage: {
                      key: {
                        input: { tokens: 1, price: 1 },
                        input_cache_read: { tokens: 1, price: 1 },
                        input_cache_write: { tokens: 1, price: 1 },
                        output_total: { tokens: 1, price: 1 },
                        output_total_reasoning_portion: { tokens: 1, price: 1 },
                      },
                    },
                  },
                },
                llm_price: 1,
                llm_charge: 1,
                call_charge: 1,
                platform_charge: 1,
                platform_usage: { category_usage: { key: { credits: 1, price: 1, quantity: 1 } } },
                platform_price: 1,
                free_minutes_consumed: 1,
                free_llm_dollars_consumed: 1,
                tts_usage: {
                  primary_tts_model: 'test-value',
                  total_audio_output_seconds: 1,
                  total_characters: 1,
                  per_voice_usage: [{ voice_id: 'test-value', audio_output_seconds: 1 }],
                },
                asr_usage: {
                  asr_model: 'test-value',
                  total_transcription_calls: 1,
                  total_audio_input_seconds: 1,
                },
                analysis: {
                  total: {
                    price: 1,
                    charge: 1,
                    runs: 1,
                    price_per_feature: { key: 1 },
                    charge_per_feature: { key: 1 },
                  },
                  last_run: {
                    price: 1,
                    charge: 1,
                    price_per_feature: { key: 1 },
                    charge_per_feature: { key: 1 },
                  },
                },
                voice_surcharge_charge: 1,
              },
              phone_call: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                agent_number: 'test-value',
                external_number: 'test-value',
                call_result: 'answered',
                type: 'twilio',
                stream_sid: 'test-value',
                call_sid: 'test-value',
              },
              batch_call: {
                batch_call_id: 'test-value',
                batch_call_recipient_id: 'test-value',
                campaign: {
                  campaign_id: 'test-value',
                  campaign_lead_id: 'test-value',
                  cold_attempt: 1,
                  conversation_type: 'initial',
                },
              },
              termination_reason: 'test-value',
              error: { code: 1, reason: 'test-value' },
              warnings: ['test-value'],
              main_language: 'test-value',
              rag_usage: { usage_count: 1, embedding_model: 'test-value' },
              text_only: true,
              features_usage: {
                language_detection: { enabled: true, used: true },
                transfer_to_agent: { enabled: true, used: true },
                transfer_to_number: { enabled: true, used: true },
                multivoice: { enabled: true, used: true },
                dtmf_tones: { enabled: true, used: true },
                external_mcp_servers: { enabled: true, used: true },
                pii_zrm_workspace: true,
                pii_zrm_agent: true,
                tool_dynamic_variable_updates: { enabled: true, used: true },
                is_livekit: true,
                voicemail_detection: { enabled: true, used: true },
                dtmf_input: { enabled: true, used: true },
                workflow: {
                  enabled: true,
                  tool_node: { enabled: true, used: true },
                  standalone_agent_node: { enabled: true, used: true },
                  phone_number_node: { enabled: true, used: true },
                  end_node: { enabled: true, used: true },
                  override_agent_node: { enabled: true, used: true },
                },
                agent_testing: {
                  enabled: true,
                  tests_ran_after_last_modification: true,
                  tests_ran_in_last_7_days: true,
                },
                versioning: { enabled: true, used: true },
                file_input: { enabled: true, used: true },
                freeform_procedure: { enabled: true, used: true },
                structured_procedure: { enabled: true, used: true },
              },
              eleven_assistant: { is_eleven_assistant: true },
              initiator_id: 'test-value',
              conversation_initiation_source: 'unknown',
              conversation_initiation_source_version: 'test-value',
              timezone: 'test-value',
              async_metadata: {
                delivery_status: 'pending',
                delivery_timestamp: 1,
                delivery_error: 'test-value',
                external_system: 'test-value',
                external_id: 'test-value',
                external_link: 'test-value',
                retry_count: 1,
                last_retry_timestamp: 1,
                last_processed_external_message_id: 'test-value',
                integration_trigger_id: 'test-value',
                platform_metadata: {
                  thread_id: 'test-value',
                  workspace_id: 'test-value',
                  conversation_initiation_source: 'plain_integration',
                },
              },
              whatsapp: {
                direction: 'inbound',
                whatsapp_phone_number_id: 'test-value',
                whatsapp_user_id: 'test-value',
                awaiting_first_user_message: true,
                recipient: { phone: 'test-value', bsuid: 'test-value' },
                call_permission_request: {
                  state: 'blocked',
                  requested_at_unix: 1,
                  responded_at_unix: 1,
                  permanent: true,
                  granted_by_user_call: true,
                },
                call_result: 'answered',
                opening_message: {
                  template_name: 'test-value',
                  wamid: 'test-value',
                  sent_at_unix: 1,
                  delivered_at_unix: 1,
                  read_at_unix: 1,
                  replied_at_unix: 1,
                  failed_at_unix: 1,
                  error_code: 'test-value',
                  pricing_category: 'test-value',
                  billable: true,
                },
              },
              sms: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                sms_user_phone_number: 'test-value',
                agent_phone_number: 'test-value',
              },
              agent_created_from: 'cli',
              agent_last_updated_from: 'cli',
              voice_rewards: [{ voice_id: 'test-value', reward_usd_cents: 1 }],
              cost_fiat: 1,
            },
            analysis: {
              evaluation_criteria_results: {
                key: {
                  criteria_id: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  scoring_mode: 'binary',
                  score: 1,
                  max_score: 1,
                },
              },
              data_collection_results: {
                key: {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  json_schema: {
                    type: 'boolean',
                    description: 'test-value',
                    enum: ['test-value'],
                    is_system_provided: true,
                    dynamic_variable: 'test-value',
                    allowed_values: { dynamic_variable: 'test-value' },
                    allowed_values_dynamic_variable: 'test-value',
                    constant_value: 'test-value',
                    is_omitted: true,
                  },
                  rationale: 'test-value',
                },
              },
              evaluation_criteria_results_list: [
                {
                  criteria_id: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  scoring_mode: 'binary',
                  score: 1,
                  max_score: 1,
                },
              ],
              data_collection_results_list: [
                {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  json_schema: {
                    type: 'boolean',
                    description: 'test-value',
                    enum: ['test-value'],
                    is_system_provided: true,
                    dynamic_variable: 'test-value',
                    allowed_values: { dynamic_variable: 'test-value' },
                    allowed_values_dynamic_variable: 'test-value',
                    constant_value: 'test-value',
                    is_omitted: true,
                  },
                  rationale: 'test-value',
                },
              ],
              call_successful: 'success',
              call_success_score: 1,
              transcript_summary: 'test-value',
              call_summary_title: 'test-value',
              scoped: [
                {
                  scope: 'conversation',
                  source_agent_id: 'test-value',
                  source_branch_id: 'test-value',
                  evaluation_criteria_results: {
                    key: {
                      criteria_id: 'test-value',
                      result: 'success',
                      rationale: 'test-value',
                      scoring_mode: 'binary',
                      score: 1,
                      max_score: 1,
                    },
                  },
                  data_collection_results: {
                    key: {
                      data_collection_id: 'test-value',
                      name: 'test-value',
                      value: {},
                      json_schema: {
                        type: 'boolean',
                        description: 'test-value',
                        enum: ['test-value'],
                        is_system_provided: true,
                        dynamic_variable: 'test-value',
                        allowed_values: { dynamic_variable: 'test-value' },
                        allowed_values_dynamic_variable: 'test-value',
                        constant_value: 'test-value',
                        is_omitted: true,
                      },
                      rationale: 'test-value',
                    },
                  },
                  successful: 'success',
                  success_score: 1,
                },
              ],
            },
            user_message_count: 1,
            agent_message_count: 1,
            visited_agents: [{ agent_id: 'test-value', branch_id: 'test-value' }],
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
            environment: 'test-value',
            conversation_id: 'test-value',
            has_audio: true,
            has_user_audio: true,
            has_response_audio: true,
            has_auxiliary_audio: true,
            transcript: [
              {
                role: 'user',
                agent_metadata: {
                  agent_id: 'test-value',
                  branch_id: 'test-value',
                  workflow_node_id: 'test-value',
                  version_id: 'test-value',
                },
                message: 'test-value',
                multivoice_message: {
                  parts: [{ text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 }],
                },
                tool_calls: [
                  {
                    type: 'system',
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    params_as_json: 'test-value',
                    tool_has_been_called: true,
                    tool_details: {
                      type: 'webhook',
                      method: 'test-value',
                      url: 'test-value',
                      headers: { key: 'test-value' },
                      path_params: { key: 'test-value' },
                      query_params: { key: 'test-value' },
                      body: 'test-value',
                    },
                  },
                ],
                tool_results: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    result_value: 'test-value',
                    is_error: true,
                    is_blocked: true,
                    tool_has_been_called: true,
                    tool_latency_secs: 1,
                    error_type: 'test-value',
                    raw_error_message: 'test-value',
                    dynamic_variable_updates: [
                      {
                        variable_name: 'test-value',
                        old_value: 'test-value',
                        new_value: 'test-value',
                        updated_at: 1,
                        tool_name: 'test-value',
                        tool_request_id: 'test-value',
                      },
                    ],
                    type: 'client',
                  },
                ],
                feedback: { score: 'like', time_in_call_secs: 1 },
                llm_override: 'test-value',
                producing_llm: 'test-value',
                time_in_call_secs: 1,
                conversation_turn_metrics: {
                  metrics: { key: { elapsed_time: 1 } },
                  convai_asr_provider: 'test-value',
                  convai_tts_model: 'test-value',
                  convai_tts_cascade: 'test-value',
                  voice_id: 'test-value',
                },
                rag_retrieval_info: {
                  chunks: [
                    { document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 },
                  ],
                  embedding_model: 'e5_mistral_7b_instruct',
                  retrieval_query: 'test-value',
                  rag_latency_secs: 1,
                  used_chunk_ids: ['test-value'],
                },
                llm_usage: {
                  model_usage: {
                    key: {
                      input: { tokens: 1, price: 1 },
                      input_cache_read: { tokens: 1, price: 1 },
                      input_cache_write: { tokens: 1, price: 1 },
                      output_total: { tokens: 1, price: 1 },
                      output_total_reasoning_portion: { tokens: 1, price: 1 },
                    },
                  },
                },
                interrupted: true,
                ignored_as_backchannel: true,
                platform_event: 'user_turn_timeout',
                original_message: 'test-value',
                reasoning: [{ summary: 'test-value', provider_redact: true }],
                source_medium: 'audio',
                source_event_id: 1,
                used_static_kb_document_ids: ['test-value'],
                user_identifier: 'test-value',
                id: 'test-value',
                created_at_unix_ms: 1,
                triggered_guardrails: [
                  {
                    guardrail_type: 'custom',
                    guardrail_name: 'test-value',
                    execution_mode: 'streaming',
                    guardrail_details: { rationale: 'test-value', type: 'llm' },
                  },
                ],
                file_input: {
                  file_id: 'test-value',
                  original_filename: 'test-value',
                  mime_type: 'test-value',
                  file_url: 'test-value',
                },
                file_inputs: [
                  {
                    file_id: 'test-value',
                    original_filename: 'test-value',
                    mime_type: 'test-value',
                    file_url: 'test-value',
                  },
                ],
                contextual_update_info: { context_id: 'test-value', is_superseded: true },
                reasoned: true,
              },
            ],
            tag_ids: ['test-value'],
            otlp_traces: { key: {} },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { format: 'json' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('format')).toBe('json');
    expect(result).toEqual({
      agentId: 'test-value',
      agentName: 'test-value',
      conversationProduct: 'test-value',
      status: 'initiated',
      userId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      metadata: {
        startTimeUnixSecs: 1,
        acceptedTimeUnixSecs: 1,
        callDurationSecs: 1,
        queueWaitSecs: 1,
        cost: 1,
        deletionSettings: {
          deletionTimeUnixSecs: 1,
          deletedLogsAtTimeUnixSecs: 1,
          deletedAudioAtTimeUnixSecs: 1,
          deletedTranscriptAtTimeUnixSecs: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
        },
        feedback: {
          type: 'thumbs',
          overallScore: 'like',
          likes: 1,
          dislikes: 1,
          rating: 1,
          comment: 'test-value',
        },
        authorizationMethod: 'invalid',
        charging: {
          devDiscount: true,
          isBurst: true,
          tier: 'test-value',
          llmUsage: {
            irreversibleGeneration: {
              modelUsage: {
                key: {
                  input: { tokens: 1, price: 1 },
                  inputCacheRead: { tokens: 1, price: 1 },
                  inputCacheWrite: { tokens: 1, price: 1 },
                  outputTotal: { tokens: 1, price: 1 },
                  outputTotalReasoningPortion: { tokens: 1, price: 1 },
                },
              },
            },
            initiatedGeneration: {
              modelUsage: {
                key: {
                  input: { tokens: 1, price: 1 },
                  inputCacheRead: { tokens: 1, price: 1 },
                  inputCacheWrite: { tokens: 1, price: 1 },
                  outputTotal: { tokens: 1, price: 1 },
                  outputTotalReasoningPortion: { tokens: 1, price: 1 },
                },
              },
            },
          },
          llmPrice: 1,
          llmCharge: 1,
          callCharge: 1,
          platformCharge: 1,
          platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
          platformPrice: 1,
          freeMinutesConsumed: 1,
          freeLlmDollarsConsumed: 1,
          ttsUsage: {
            primaryTtsModel: 'test-value',
            totalAudioOutputSeconds: 1,
            totalCharacters: 1,
            perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
          },
          asrUsage: {
            asrModel: 'test-value',
            totalTranscriptionCalls: 1,
            totalAudioInputSeconds: 1,
          },
          analysis: {
            total: {
              price: 1,
              charge: 1,
              runs: 1,
              pricePerFeature: { key: 1 },
              chargePerFeature: { key: 1 },
            },
            lastRun: {
              price: 1,
              charge: 1,
              pricePerFeature: { key: 1 },
              chargePerFeature: { key: 1 },
            },
          },
          voiceSurchargeCharge: 1,
        },
        phoneCall: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          agentNumber: 'test-value',
          externalNumber: 'test-value',
          callResult: 'answered',
          type: 'twilio',
          streamSid: 'test-value',
          callSid: 'test-value',
        },
        batchCall: {
          batchCallId: 'test-value',
          batchCallRecipientId: 'test-value',
          campaign: {
            campaignId: 'test-value',
            campaignLeadId: 'test-value',
            coldAttempt: 1,
            conversationType: 'initial',
          },
        },
        terminationReason: 'test-value',
        error: { code: 1, reason: 'test-value' },
        warnings: ['test-value'],
        mainLanguage: 'test-value',
        ragUsage: { usageCount: 1, embeddingModel: 'test-value' },
        textOnly: true,
        featuresUsage: {
          languageDetection: { enabled: true, used: true },
          transferToAgent: { enabled: true, used: true },
          transferToNumber: { enabled: true, used: true },
          multivoice: { enabled: true, used: true },
          dtmfTones: { enabled: true, used: true },
          externalMcpServers: { enabled: true, used: true },
          piiZrmWorkspace: true,
          piiZrmAgent: true,
          toolDynamicVariableUpdates: { enabled: true, used: true },
          isLivekit: true,
          voicemailDetection: { enabled: true, used: true },
          dtmfInput: { enabled: true, used: true },
          workflow: {
            enabled: true,
            toolNode: { enabled: true, used: true },
            standaloneAgentNode: { enabled: true, used: true },
            phoneNumberNode: { enabled: true, used: true },
            endNode: { enabled: true, used: true },
            overrideAgentNode: { enabled: true, used: true },
          },
          agentTesting: {
            enabled: true,
            testsRanAfterLastModification: true,
            testsRanInLast7Days: true,
          },
          versioning: { enabled: true, used: true },
          fileInput: { enabled: true, used: true },
          freeformProcedure: { enabled: true, used: true },
          structuredProcedure: { enabled: true, used: true },
        },
        elevenAssistant: { isElevenAssistant: true },
        initiatorId: 'test-value',
        conversationInitiationSource: 'unknown',
        conversationInitiationSourceVersion: 'test-value',
        timezone: 'test-value',
        asyncMetadata: {
          deliveryStatus: 'pending',
          deliveryTimestamp: 1,
          deliveryError: 'test-value',
          externalSystem: 'test-value',
          externalId: 'test-value',
          externalLink: 'test-value',
          retryCount: 1,
          lastRetryTimestamp: 1,
          lastProcessedExternalMessageId: 'test-value',
          integrationTriggerId: 'test-value',
          platformMetadata: {
            threadId: 'test-value',
            workspaceId: 'test-value',
            conversationInitiationSource: 'plain_integration',
          },
        },
        whatsapp: {
          direction: 'inbound',
          whatsappPhoneNumberId: 'test-value',
          whatsappUserId: 'test-value',
          awaitingFirstUserMessage: true,
          recipient: { phone: 'test-value', bsuid: 'test-value' },
          callPermissionRequest: {
            state: 'blocked',
            requestedAtUnix: 1,
            respondedAtUnix: 1,
            permanent: true,
            grantedByUserCall: true,
          },
          callResult: 'answered',
          openingMessage: {
            templateName: 'test-value',
            wamid: 'test-value',
            sentAtUnix: 1,
            deliveredAtUnix: 1,
            readAtUnix: 1,
            repliedAtUnix: 1,
            failedAtUnix: 1,
            errorCode: 'test-value',
            pricingCategory: 'test-value',
            billable: true,
          },
        },
        sms: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          smsUserPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
        },
        agentCreatedFrom: 'cli',
        agentLastUpdatedFrom: 'cli',
        voiceRewards: [{ voiceId: 'test-value', rewardUsdCents: 1 }],
        costFiat: 1,
      },
      analysis: {
        evaluationCriteriaResults: {
          key: {
            criteriaId: 'test-value',
            result: 'success',
            rationale: 'test-value',
            scoringMode: 'binary',
            score: 1,
            maxScore: 1,
          },
        },
        dataCollectionResults: {
          key: {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            jsonSchema: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValues: { dynamicVariable: 'test-value' },
              allowedValuesDynamicVariable: 'test-value',
              constantValue: 'test-value',
              isOmitted: true,
            },
            rationale: 'test-value',
          },
        },
        evaluationCriteriaResultsList: [
          {
            criteriaId: 'test-value',
            result: 'success',
            rationale: 'test-value',
            scoringMode: 'binary',
            score: 1,
            maxScore: 1,
          },
        ],
        dataCollectionResultsList: [
          {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            jsonSchema: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValues: { dynamicVariable: 'test-value' },
              allowedValuesDynamicVariable: 'test-value',
              constantValue: 'test-value',
              isOmitted: true,
            },
            rationale: 'test-value',
          },
        ],
        callSuccessful: 'success',
        callSuccessScore: 1,
        transcriptSummary: 'test-value',
        callSummaryTitle: 'test-value',
        scoped: [
          {
            scope: 'conversation',
            sourceAgentId: 'test-value',
            sourceBranchId: 'test-value',
            evaluationCriteriaResults: {
              key: {
                criteriaId: 'test-value',
                result: 'success',
                rationale: 'test-value',
                scoringMode: 'binary',
                score: 1,
                maxScore: 1,
              },
            },
            dataCollectionResults: {
              key: {
                dataCollectionId: 'test-value',
                name: 'test-value',
                value: {},
                jsonSchema: {
                  type: 'boolean',
                  description: 'test-value',
                  enum: ['test-value'],
                  isSystemProvided: true,
                  dynamicVariable: 'test-value',
                  allowedValues: { dynamicVariable: 'test-value' },
                  allowedValuesDynamicVariable: 'test-value',
                  constantValue: 'test-value',
                  isOmitted: true,
                },
                rationale: 'test-value',
              },
            },
            successful: 'success',
            successScore: 1,
          },
        ],
      },
      userMessageCount: 1,
      agentMessageCount: 1,
      visitedAgents: [{ agentId: 'test-value', branchId: 'test-value' }],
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
      environment: 'test-value',
      conversationId: 'test-value',
      hasAudio: true,
      hasUserAudio: true,
      hasResponseAudio: true,
      hasAuxiliaryAudio: true,
      transcript: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              type: 'system',
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
              toolDetails: {
                type: 'webhook',
                method: 'test-value',
                url: 'test-value',
                headers: { key: 'test-value' },
                pathParams: { key: 'test-value' },
                queryParams: { key: 'test-value' },
                body: 'test-value',
              },
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
              dynamicVariableUpdates: [
                {
                  variableName: 'test-value',
                  oldValue: 'test-value',
                  newValue: 'test-value',
                  updatedAt: 1,
                  toolName: 'test-value',
                  toolRequestId: 'test-value',
                },
              ],
              type: 'client',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            metrics: { key: { elapsedTime: 1 } },
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {
            modelUsage: {
              key: {
                input: { tokens: 1, price: 1 },
                inputCacheRead: { tokens: 1, price: 1 },
                inputCacheWrite: { tokens: 1, price: 1 },
                outputTotal: { tokens: 1, price: 1 },
                outputTotalReasoningPortion: { tokens: 1, price: 1 },
              },
            },
          },
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [
            {
              guardrailType: 'custom',
              guardrailName: 'test-value',
              executionMode: 'streaming',
              guardrailDetails: { rationale: 'test-value', type: 'llm' },
            },
          ],
          fileInput: {
            fileId: 'test-value',
            originalFilename: 'test-value',
            mimeType: 'test-value',
            fileUrl: 'test-value',
          },
          fileInputs: [
            {
              fileId: 'test-value',
              originalFilename: 'test-value',
              mimeType: 'test-value',
              fileUrl: 'test-value',
            },
          ],
          contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
          reasoned: true,
        },
      ],
      tagIds: ['test-value'],
      otlpTraces: { key: {} },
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { format: 'json' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('getSummary sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            conversation_id: 'test-value',
            agent_id: 'test-value',
            status: 'initiated',
            call_summary_title: 'test-value',
            transcript_summary: 'test-value',
            call_successful: 'success',
            message_count: 1,
            messages: [{ role: 'user', message: 'test-value' }],
            messages_omitted: true,
            note: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSummary('test-value', { maxMessages: 1 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('max_messages')).toBe('1');
    expect(result).toEqual({
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    });
  });

  it('getSummary decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getSummary('test-value', { maxMessages: 1 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });

  it('getSipMessages sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            sip_messages: [
              {
                call_id: 'test-value',
                phone_numbers: ['test-value'],
                local_address: 'test-value',
                remote_address: 'test-value',
                transport: 'test-value',
                raw_message: 'test-value',
                error_message: 'test-value',
                direction: 'in',
                created_at_unix_micro: 1,
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSipMessages('test-value', {
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      sipMessages: [
        {
          callId: 'test-value',
          phoneNumbers: ['test-value'],
          localAddress: 'test-value',
          remoteAddress: 'test-value',
          transport: 'test-value',
          rawMessage: 'test-value',
          errorMessage: 'test-value',
          direction: 'in',
          createdAtUnixMicro: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('getSipMessages decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getSipMessages('test-value', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('sendMessage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            turn_id: 'test-value',
            status: 'in_progress',
            output: [
              {
                type: 'text',
                role: 'agent',
                id: 'test-value',
                text: 'test-value',
                created_at_unix_ms: 1,
              },
            ],
            error: { type: 'test-value', code: 'test-value', message: 'test-value' },
            required_actions: [
              {
                type: 'client_tool_call',
                tool_call_id: 'test-value',
                tool_name: 'test-value',
                parameters: { key: {} },
              },
            ],
            stream_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.sendMessage('test-value', {
      input: [{ type: 'user_message', content: [{ type: 'text', text: 'test-value' }] }],
      background: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      input: [{ type: 'user_message', content: [{ type: 'text', text: 'test-value' }] }],
      background: true,
    });
    expect(result).toEqual({
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    });
  });

  it('sendMessage decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.sendMessage('test-value', {
        input: [{ type: 'user_message', content: [{ type: 'text', text: 'test-value' }] }],
        background: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('getTurn sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            turn_id: 'test-value',
            status: 'in_progress',
            output: [
              {
                type: 'text',
                role: 'agent',
                id: 'test-value',
                text: 'test-value',
                created_at_unix_ms: 1,
              },
            ],
            error: { type: 'test-value', code: 'test-value', message: 'test-value' },
            required_actions: [
              {
                type: 'client_tool_call',
                tool_call_id: 'test-value',
                tool_name: 'test-value',
                parameters: { key: {} },
              },
            ],
            stream_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getTurn('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      turnId: 'test-value',
      status: 'in_progress',
      output: [
        { type: 'text', role: 'agent', id: 'test-value', text: 'test-value', createdAtUnixMs: 1 },
      ],
      error: { type: 'test-value', code: 'test-value', message: 'test-value' },
      requiredActions: [
        {
          type: 'client_tool_call',
          toolCallId: 'test-value',
          toolName: 'test-value',
          parameters: { key: {} },
        },
      ],
      streamCursor: 'test-value',
    });
  });

  it('getTurn decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getTurn('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });
});
