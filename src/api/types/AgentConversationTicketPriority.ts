import * as core from '../../core';

export const AgentConversationTicketPriority = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Urgent: 'urgent',
} as const;

export type AgentConversationTicketPriority =
  (typeof AgentConversationTicketPriority)[keyof typeof AgentConversationTicketPriority];

export const agentConversationTicketPriority: core.serialization.Schema<
  any,
  AgentConversationTicketPriority
> = core.serialization.enum_(['low', 'medium', 'high', 'urgent']);
