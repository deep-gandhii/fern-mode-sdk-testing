import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketPriorityChangeResponseModelRequest,
  ticketPriorityChangeResponseModelResponse,
} from '../../api/types/TicketPriorityChangeResponseModel';
import type { AgentConversationTicketPriority } from './AgentConversationTicketPriority';

export const TicketPriorityChangeResponseModel: core.serialization.Schema<
  TicketPriorityChangeResponseModel.Raw,
  ElevenLabs.TicketPriorityChangeResponseModel
> = ticketPriorityChangeResponseModelResponse;

export declare namespace TicketPriorityChangeResponseModel {
  export interface Raw {
    priority: AgentConversationTicketPriority.Raw | null;
    changed_by_user_id: string;
    changed_at_unix_secs: number;
  }
}
