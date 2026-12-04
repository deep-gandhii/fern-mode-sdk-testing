import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createManualTicketRequestModelRequest,
  createManualTicketRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/triageTickets/types/CreateManualTicketRequestModel';
import type { AgentConversationTicketPriority } from '../../../../../types/AgentConversationTicketPriority';

export const CreateManualTicketRequestModel: core.serialization.Schema<
  CreateManualTicketRequestModel.Raw,
  ElevenLabs.agents.triageTickets.CreateManualTicketRequestModel
> = createManualTicketRequestModelResponse;

export declare namespace CreateManualTicketRequestModel {
  export interface Raw {
    title?: string | null;
    qa_comment: string;
    priority?: AgentConversationTicketPriority.Raw | null;
  }
}
