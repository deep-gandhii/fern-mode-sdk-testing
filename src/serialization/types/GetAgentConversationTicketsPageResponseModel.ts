import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentConversationTicketsPageResponseModelRequest,
  getAgentConversationTicketsPageResponseModelResponse,
} from '../../api/types/GetAgentConversationTicketsPageResponseModel';
import type { AgentConversationTicketResponseModel } from './AgentConversationTicketResponseModel';

export const GetAgentConversationTicketsPageResponseModel: core.serialization.Schema<
  GetAgentConversationTicketsPageResponseModel.Raw,
  ElevenLabs.GetAgentConversationTicketsPageResponseModel
> = getAgentConversationTicketsPageResponseModelResponse;

export declare namespace GetAgentConversationTicketsPageResponseModel {
  export interface Raw {
    agent_conversation_tickets: AgentConversationTicketResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
