import * as core from '../../core';

export const AgentConversationTicketStatus = {
  Open: 'open',
  InProgress: 'in_progress',
  Resolved: 'resolved',
  Cancelled: 'cancelled',
  Merged: 'merged',
} as const;

export type AgentConversationTicketStatus =
  (typeof AgentConversationTicketStatus)[keyof typeof AgentConversationTicketStatus];

export const agentConversationTicketStatus: core.serialization.Schema<
  any,
  AgentConversationTicketStatus
> = core.serialization.enum_(['open', 'in_progress', 'resolved', 'cancelled', 'merged']);
