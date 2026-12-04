import { describe, it, expect } from '@jest/globals';
import {
  ticketPriorityChangeResponseModel,
  ticketPriorityChangeResponseModelRequest,
  ticketPriorityChangeResponseModelResponse,
} from '../../../../src/api/types/TicketPriorityChangeResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketPriorityChangeResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 } as never;
    const wire = ticketPriorityChangeResponseModelRequest.jsonOrThrow(value);
    const roundTripped = ticketPriorityChangeResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string changedByUserId', () => {
    const value = { priority: 'low', changedByUserId: 42, changedAtUnixSecs: 1 } as unknown;
    expect(() => ticketPriorityChangeResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
