import { describe, it, expect } from '@jest/globals';
import {
  promptAgentApiModelWorkflowOverrideOutputToolsItem,
  promptAgentApiModelWorkflowOverrideOutputToolsItemRequest,
  promptAgentApiModelWorkflowOverrideOutputToolsItemResponse,
} from '../../../../src/api/types/PromptAgentApiModelWorkflowOverrideOutputToolsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptAgentApiModelWorkflowOverrideOutputToolsItem', () => {
  it('accepts branch: WebhookToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
          key: {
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
        },
        queryParamsSchema: {
          properties: {
            key: {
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
          },
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          type: 'object',
          required: ['test-value'],
          properties: {
            key: {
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
          },
          requiredConstraints: {
            anyOf: [{ required: ['test-value'] }],
            allOf: [{ required: ['test-value'] }],
          },
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          type: 'object',
          required: ['test-value'],
          properties: {
            key: {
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
          },
          requiredConstraints: {
            anyOf: [{ required: ['test-value'] }],
            allOf: [{ required: ['test-value'] }],
          },
        },
        responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
      type: 'webhook',
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: -1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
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
        },
        requiredConstraints: {
          anyOf: [{ required: ['test-value'] }],
          allOf: [{ required: ['test-value'] }],
        },
      },
      expectsResponse: true,
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      type: 'client',
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SystemToolConfigOutput', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      params: { systemToolType: 'end_call' },
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: McpToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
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
        },
        requiredConstraints: {
          anyOf: [{ required: ['test-value'] }],
          allOf: [{ required: ['test-value'] }],
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      type: 'mcp',
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ApiIntegrationWebhookToolConfigOutput', () => {
    const value = {
      type: 'api_integration_webhook',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      toolVersion: 'test-value',
      apiIntegrationId: 'test-value',
      apiIntegrationConnectionId: 'test-value',
      apiSchemaOverrides: {
        schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        responseFilterMode: 'all',
        responseFilters: ['test-value'],
        requestHeaders: { key: 'test-value' },
      },
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 5', () => {
    const value = { type: 'smb' } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
