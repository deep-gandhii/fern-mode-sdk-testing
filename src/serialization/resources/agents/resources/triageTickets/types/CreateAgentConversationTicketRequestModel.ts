import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createAgentConversationTicketRequestModelRequest,
  createAgentConversationTicketRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/triageTickets/types/CreateAgentConversationTicketRequestModel';
import type { AgentConversationTicketPriority } from '../../../../../types/AgentConversationTicketPriority';
import type { TurnCommentRequestModel } from '../../../../../types/TurnCommentRequestModel';

export const CreateAgentConversationTicketRequestModel: core.serialization.Schema<
  CreateAgentConversationTicketRequestModel.Raw,
  ElevenLabs.agents.triageTickets.CreateAgentConversationTicketRequestModel
> = createAgentConversationTicketRequestModelResponse;

export declare namespace CreateAgentConversationTicketRequestModel {
  export interface Raw {
    conversation_id: string;
    title?: string | null;
    qa_comment?: string | null;
    turn_comments?: TurnCommentRequestModel.Raw[] | null;
    priority?: AgentConversationTicketPriority.Raw | null;
  }
}
