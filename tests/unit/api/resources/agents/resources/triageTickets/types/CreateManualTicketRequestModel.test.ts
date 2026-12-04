import { describe, it, expect } from '@jest/globals';
import {
  createManualTicketRequestModel,
  createManualTicketRequestModelRequest,
  createManualTicketRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/triageTickets/types/CreateManualTicketRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateManualTicketRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', qaComment: 'test-value', priority: 'low' } as never;
    const wire = createManualTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createManualTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = { qaComment: 'test-value', priority: 'low' } as never;
    const wire = createManualTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createManualTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = { title: 'test-value', qaComment: 'test-value' } as never;
    const wire = createManualTicketRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createManualTicketRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string qaComment', () => {
    const value = { title: 'test-value', qaComment: 42, priority: 'low' } as unknown;
    expect(() => createManualTicketRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
