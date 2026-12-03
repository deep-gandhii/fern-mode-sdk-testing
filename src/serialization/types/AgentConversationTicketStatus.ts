import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentConversationTicketStatus } from '../../api/types/AgentConversationTicketStatus';

export const AgentConversationTicketStatus: core.serialization.Schema<
  AgentConversationTicketStatus.Raw,
  ElevenLabs.AgentConversationTicketStatus
> = agentConversationTicketStatus;

export declare namespace AgentConversationTicketStatus {
  export type Raw = 'open' | 'in_progress' | 'resolved' | 'cancelled' | 'merged';
}
