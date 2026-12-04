import { describe, it, expect } from '@jest/globals';
import {
  subagentConfigInput,
  subagentConfigInputRequest,
  subagentConfigInputResponse,
} from '../../../../src/api/types/SubagentConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubagentConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      agents: [
        {
          executionMode: 'immediate',
          timeoutSecs: 10,
          agentId: 'test-value',
          branchId: 'test-value',
          description: 'test-value',
          parameters: {
            propertyKind: 'array',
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
        },
      ],
      selfSubagent: { executionMode: 'immediate', timeoutSecs: 10, description: 'test-value' },
    } as never;
    const wire = subagentConfigInputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agents', () => {
    const value = {
      selfSubagent: { executionMode: 'immediate', timeoutSecs: 10, description: 'test-value' },
    } as never;
    const wire = subagentConfigInputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfSubagent', () => {
    const value = {
      agents: [
        {
          executionMode: 'immediate',
          timeoutSecs: 10,
          agentId: 'test-value',
          branchId: 'test-value',
          description: 'test-value',
          parameters: {
            propertyKind: 'array',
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
        },
      ],
    } as never;
    const wire = subagentConfigInputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
