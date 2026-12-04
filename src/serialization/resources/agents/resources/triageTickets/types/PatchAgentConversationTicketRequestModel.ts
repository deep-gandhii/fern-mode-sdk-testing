import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  patchAgentConversationTicketRequestModelRequest,
  patchAgentConversationTicketRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/triageTickets/types/PatchAgentConversationTicketRequestModel';
import type { AgentConversationTicketPriority } from '../../../../../types/AgentConversationTicketPriority';
import type { AgentConversationTicketStatus } from '../../../../../types/AgentConversationTicketStatus';

export const PatchAgentConversationTicketRequestModel: core.serialization.Schema<
  PatchAgentConversationTicketRequestModel.Raw,
  ElevenLabs.agents.triageTickets.PatchAgentConversationTicketRequestModel
> = patchAgentConversationTicketRequestModelResponse;

export declare namespace PatchAgentConversationTicketRequestModel {
  export interface Raw {
    title?: string | null;
    qa_comment?: string | null;
    status?: AgentConversationTicketStatus.Raw | null;
    assignee_user_id?: string | null;
    priority?: AgentConversationTicketPriority.Raw | null;
  }
}
