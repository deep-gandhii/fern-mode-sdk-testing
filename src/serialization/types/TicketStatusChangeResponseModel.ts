import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketStatusChangeResponseModelRequest,
  ticketStatusChangeResponseModelResponse,
} from '../../api/types/TicketStatusChangeResponseModel';
import type { AgentConversationTicketStatus } from './AgentConversationTicketStatus';

export const TicketStatusChangeResponseModel: core.serialization.Schema<
  TicketStatusChangeResponseModel.Raw,
  ElevenLabs.TicketStatusChangeResponseModel
> = ticketStatusChangeResponseModelResponse;

export declare namespace TicketStatusChangeResponseModel {
  export interface Raw {
    status: AgentConversationTicketStatus.Raw;
    changed_by_user_id: string | null;
    changed_at_unix_secs: number;
  }
}
