import * as core from '../../core';

export const AgentConversationTicketSource = {
  Qa: 'qa',
  Agent: 'agent',
  Manual: 'manual',
} as const;

export type AgentConversationTicketSource =
  (typeof AgentConversationTicketSource)[keyof typeof AgentConversationTicketSource];

export const agentConversationTicketSource: core.serialization.Schema<
  any,
  AgentConversationTicketSource
> = core.serialization.enum_(['qa', 'agent', 'manual']);
