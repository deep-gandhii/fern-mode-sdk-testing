import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentConversationTicketSource } from '../../api/types/AgentConversationTicketSource';

export const AgentConversationTicketSource: core.serialization.Schema<
  AgentConversationTicketSource.Raw,
  ElevenLabs.AgentConversationTicketSource
> = agentConversationTicketSource;

export declare namespace AgentConversationTicketSource {
  export type Raw = 'qa' | 'agent' | 'manual';
}
