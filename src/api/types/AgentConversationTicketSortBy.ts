import * as core from '../../core';

export const AgentConversationTicketSortBy = {
  CreatedAt: 'created_at',
  Priority: 'priority',
  LastReported: 'last_reported',
} as const;

export type AgentConversationTicketSortBy =
  (typeof AgentConversationTicketSortBy)[keyof typeof AgentConversationTicketSortBy];

export const agentConversationTicketSortBy: core.serialization.Schema<
  any,
  AgentConversationTicketSortBy
> = core.serialization.enum_(['created_at', 'priority', 'last_reported']);
