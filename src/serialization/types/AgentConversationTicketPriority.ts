import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentConversationTicketPriority } from '../../api/types/AgentConversationTicketPriority';

export const AgentConversationTicketPriority: core.serialization.Schema<
  AgentConversationTicketPriority.Raw,
  ElevenLabs.AgentConversationTicketPriority
> = agentConversationTicketPriority;

export declare namespace AgentConversationTicketPriority {
  export type Raw = 'low' | 'medium' | 'high' | 'urgent';
}
