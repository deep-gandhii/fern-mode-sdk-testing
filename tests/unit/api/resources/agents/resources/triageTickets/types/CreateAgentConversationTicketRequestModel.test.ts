import { describe, it, expect } from '@jest/globals';
import {
  createAgentConversationTicketRequestModel,
  createAgentConversationTicketRequestModelRequest,
  createAgentConversationTicketRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/triageTickets/types/CreateAgentConversationTicketRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateAgentConversationTicketRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      title: 'test-value',
      qaComment: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
      priority: 'low',
    } as never;
    const wire = createAgentConversationTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      conversationId: 'test-value',
      qaComment: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
      priority: 'low',
    } as never;
    const wire = createAgentConversationTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit qaComment', () => {
    const value = {
      conversationId: 'test-value',
      title: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
      priority: 'low',
    } as never;
    const wire = createAgentConversationTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnComments', () => {
    const value = {
      conversationId: 'test-value',
      title: 'test-value',
      qaComment: 'test-value',
      priority: 'low',
    } as never;
    const wire = createAgentConversationTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      conversationId: 'test-value',
      title: 'test-value',
      qaComment: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
    } as never;
    const wire = createAgentConversationTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      title: 'test-value',
      qaComment: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
      priority: 'low',
    } as unknown;
    expect(() => createAgentConversationTicketRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
