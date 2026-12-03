import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentConversationTicketSortBy } from '../../api/types/AgentConversationTicketSortBy';

export const AgentConversationTicketSortBy: core.serialization.Schema<
  AgentConversationTicketSortBy.Raw,
  ElevenLabs.AgentConversationTicketSortBy
> = agentConversationTicketSortBy;

export declare namespace AgentConversationTicketSortBy {
  export type Raw = 'created_at' | 'priority' | 'last_reported';
}
