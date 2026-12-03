import { describe, it, expect } from '@jest/globals';
import {
  unitTestRunResponseModelTestInfo,
  unitTestRunResponseModelTestInfoRequest,
  unitTestRunResponseModelTestInfoResponse,
} from '../../../../src/api/types/UnitTestRunResponseModelTestInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestRunResponseModelTestInfo', () => {
  it('accepts branch: ResponseUnitTestModel', () => {
    const value = {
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
      type: 'llm',
    } as never;
    expect(() =>
      unitTestRunResponseModelTestInfoResponse.parseOrThrow(
        unitTestRunResponseModelTestInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ToolCallUnitTestModel', () => {
    const value = {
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
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: {
          type: 'node_id',
          agentId: 'test-value',
          targetNodeId: 'test-value',
        },
        guardrailTrigger: { type: 'any' },
      },
      checkAnyToolMatches: true,
      type: 'tool',
    } as never;
    expect(() =>
      unitTestRunResponseModelTestInfoResponse.parseOrThrow(
        unitTestRunResponseModelTestInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SimulationTestModel', () => {
    const value = {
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
      successConditions: ['test-value'],
      simulationScenario: 'test-value',
      simulationMaxTurns: 1,
      simulationEnvironment: 'test-value',
      toolMockConfig: {
        mockingStrategy: 'all',
        fallbackStrategy: 'call_real_tool',
        mockedToolIds: ['test-value'],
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
      evaluationModel: 'gpt-4o-mini',
      simulatedUserModel: 'gpt-4o-mini',
      type: 'simulation',
    } as never;
    expect(() =>
      unitTestRunResponseModelTestInfoResponse.parseOrThrow(
        unitTestRunResponseModelTestInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
