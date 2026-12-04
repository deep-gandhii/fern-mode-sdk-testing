import { describe, it, expect } from '@jest/globals';
import {
  toolsResponseModel,
  toolsResponseModelRequest,
  toolsResponseModelResponse,
} from '../../../../src/api/types/ToolsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      tools: [
        {
          id: 'test-value',
          toolConfig: {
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
              responseFilter: {
                mode: 'all',
                filters: ['test-value'],
                contentType: 'application/json',
              },
              contentType: 'application/json',
              authResolvedParams: ['test-value'],
              authConnection: { authConnectionId: 'test-value' },
            },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
            anonymousAccessLevelOverride: 'admin',
            accessSource: 'creator',
          },
          usageStats: { totalCalls: 1, avgLatencySecs: 1 },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = toolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      tools: [
        {
          id: 'test-value',
          toolConfig: {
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
              responseFilter: {
                mode: 'all',
                filters: ['test-value'],
                contentType: 'application/json',
              },
              contentType: 'application/json',
              authResolvedParams: ['test-value'],
              authConnection: { authConnectionId: 'test-value' },
            },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
            anonymousAccessLevelOverride: 'admin',
            accessSource: 'creator',
          },
          usageStats: { totalCalls: 1, avgLatencySecs: 1 },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
      ],
      hasMore: true,
    } as never;
    const wire = toolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
