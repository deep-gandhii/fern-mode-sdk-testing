import { describe, it, expect } from '@jest/globals';
import {
  streamEnvelopeEvent,
  streamEnvelopeEventRequest,
  streamEnvelopeEventResponse,
} from '../../../../src/api/types/StreamEnvelopeEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StreamEnvelopeEvent', () => {
  it('accepts branch: StreamEndedEvent', () => {
    const value = {
      streamEndedEvent: {
        status: 'in_progress',
        error: { type: 'test-value', code: 'test-value', message: 'test-value' },
        requiredActions: [
          {
            type: 'client_tool_call',
            toolCallId: 'test-value',
            toolName: 'test-value',
            parameters: { key: {} },
          },
        ],
      },
      type: 'stream_ended',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentChatResponsePartClientEvent', () => {
    const value = {
      textResponsePart: { text: 'test-value', type: 'start', eventId: 1, responseId: 'test-value' },
      type: 'agent_chat_response_part',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentReasoningResponsePartClientEvent', () => {
    const value = {
      reasoningResponsePart: { text: 'test-value', type: 'start', eventId: 1 },
      type: 'agent_reasoning_response_part',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentResponseClientEvent', () => {
    const value = {
      agentResponseEvent: {
        agentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
        inResponseToIds: ['test-value'],
        responseType: 'text',
        attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
      },
      type: 'agent_response',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentToolRequestStreamedEvent', () => {
    const value = {
      agentToolRequest: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        toolType: 'test-value',
        eventId: 1,
        expectsResponse: true,
        disableInterruptions: true,
        responseTimeoutSecs: 1,
        executionMode: 'test-value',
      },
      type: 'agent_tool_request',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentToolResponseStreamedEvent', () => {
    const value = {
      agentToolResponse: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        toolType: 'test-value',
        isError: true,
        isBlocked: true,
        eventId: 1,
        isCalled: true,
        status: 'success',
      },
      type: 'agent_tool_response',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolCallEvent', () => {
    const value = {
      clientToolCall: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        parameters: { key: {} },
        eventId: 1,
        expectsResponse: true,
      },
      type: 'client_tool_call',
    } as never;
    expect(() =>
      streamEnvelopeEventResponse.parseOrThrow(streamEnvelopeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
