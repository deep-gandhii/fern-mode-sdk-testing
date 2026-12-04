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
import { TestsClient } from '../../../../../../../../src/api/resources/agents/resources/tests/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TestsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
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
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
        },
      ],
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'llm',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      from_conversation_metadata: {
        conversation_id: 'test-value',
        agent_id: 'test-value',
        branch_id: 'test-value',
        workflow_node_id: 'test-value',
        original_agent_reply: [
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
              chunks: [{ document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 }],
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
          },
        ],
      },
      dynamic_variables: { key: {} },
      chat_history: [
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
            chunks: [{ document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 }],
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
        },
      ],
      conversation_initiation_source: 'unknown',
      environment: 'test-value',
      success_condition: 'test-value',
      success_examples: [{ response: 'test-value', type: 'success' }],
      failure_examples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parent_folder_id: 'test-value',
      type: 'llm',
    });
    expect(result).toEqual({ id: 'test-value' });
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
          originalAgentReply: [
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
            },
          ],
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
          },
        ],
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('move sends the real wire request and decodes the response', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.move({ entityIds: ['test-value'], moveTo: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      entity_ids: ['test-value'],
      move_to: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('move decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.move({ entityIds: ['test-value'], moveTo: 'test-value' }),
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
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            from_conversation_metadata: {
              conversation_id: 'test-value',
              agent_id: 'test-value',
              branch_id: 'test-value',
              workflow_node_id: 'test-value',
              original_agent_reply: [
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
                    parts: [
                      { text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 },
                    ],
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
                },
              ],
            },
            dynamic_variables: { key: {} },
            chat_history: [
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
              },
            ],
            conversation_initiation_source: 'unknown',
            environment: 'test-value',
            success_condition: 'test-value',
            success_examples: [{ response: 'test-value', type: 'success' }],
            failure_examples: [{ response: 'test-value', type: 'failure' }],
            id: 'test-value',
            name: 'test-value',
            type: 'llm',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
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
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
        },
      ],
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      id: 'test-value',
      name: 'test-value',
      type: 'llm',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            from_conversation_metadata: {
              conversation_id: 'test-value',
              agent_id: 'test-value',
              branch_id: 'test-value',
              workflow_node_id: 'test-value',
              original_agent_reply: [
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
                    parts: [
                      { text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 },
                    ],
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
                },
              ],
            },
            dynamic_variables: { key: {} },
            chat_history: [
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
              },
            ],
            conversation_initiation_source: 'unknown',
            environment: 'test-value',
            success_condition: 'test-value',
            success_examples: [{ response: 'test-value', type: 'success' }],
            failure_examples: [{ response: 'test-value', type: 'failure' }],
            id: 'test-value',
            name: 'test-value',
            type: 'llm',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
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
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
        },
      ],
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'llm',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      from_conversation_metadata: {
        conversation_id: 'test-value',
        agent_id: 'test-value',
        branch_id: 'test-value',
        workflow_node_id: 'test-value',
        original_agent_reply: [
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
              chunks: [{ document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 }],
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
          },
        ],
      },
      dynamic_variables: { key: {} },
      chat_history: [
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
            chunks: [{ document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 }],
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
        },
      ],
      conversation_initiation_source: 'unknown',
      environment: 'test-value',
      success_condition: 'test-value',
      success_examples: [{ response: 'test-value', type: 'success' }],
      failure_examples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parent_folder_id: 'test-value',
      type: 'llm',
    });
    expect(result).toEqual({
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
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
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
        },
      ],
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      id: 'test-value',
      name: 'test-value',
      type: 'llm',
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
          originalAgentReply: [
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
            },
          ],
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
          },
        ],
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('summaries sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            tests: {
              key: {
                id: 'test-value',
                name: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                  anonymous_access_level_override: 'admin',
                  access_source: 'creator',
                },
                created_at_unix_secs: 1,
                last_updated_at_unix_secs: 1,
                type: 'llm',
                entity_type: 'test',
                folder_parent_id: 'test-value',
                folder_path: [{ id: 'test-value', name: 'test-value' }],
                children_count: 1,
                conversation_initiation_source: 'unknown',
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.summaries({ testIds: ['test-value'] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ test_ids: ['test-value'] });
    expect(result).toEqual({
      tests: {
        key: {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
            anonymousAccessLevelOverride: 'admin',
            accessSource: 'creator',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
        },
      },
    });
  });

  it('summaries decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(service.summaries({ testIds: ['test-value'] })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            tests: [
              {
                id: 'test-value',
                name: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                  anonymous_access_level_override: 'admin',
                  access_source: 'creator',
                },
                created_at_unix_secs: 1,
                last_updated_at_unix_secs: 1,
                type: 'llm',
                entity_type: 'test',
                folder_parent_id: 'test-value',
                folder_path: [{ id: 'test-value', name: 'test-value' }],
                children_count: 1,
                conversation_initiation_source: 'unknown',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      search: 'test-value',
      parentFolderId: 'test-value',
      types: [],
      includeFolders: true,
      sortMode: 'default',
      sharingMode: 'all',
      createdByUserId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('parent_folder_id')).toBe('test-value');
    // 'types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('types')).toBe(false);
    expect(parsedUrl.searchParams.get('include_folders')).toBe('true');
    expect(parsedUrl.searchParams.get('sort_mode')).toBe('default');
    expect(parsedUrl.searchParams.get('sharing_mode')).toBe('all');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    expect(result).toEqual({
      tests: [
        {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
            anonymousAccessLevelOverride: 'admin',
            accessSource: 'creator',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        search: 'test-value',
        parentFolderId: 'test-value',
        types: [],
        includeFolders: true,
        sortMode: 'default',
        sharingMode: 'all',
        createdByUserId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
