import * as core from '../../core';

export const TicketSearchMatchField = {
  Title: 'title',
  Description: 'description',
  Comment: 'comment',
  TurnComment: 'turn_comment',
} as const;

export type TicketSearchMatchField =
  (typeof TicketSearchMatchField)[keyof typeof TicketSearchMatchField];

export const ticketSearchMatchField: core.serialization.Schema<any, TicketSearchMatchField> =
  core.serialization.enum_(['title', 'description', 'comment', 'turn_comment']);
