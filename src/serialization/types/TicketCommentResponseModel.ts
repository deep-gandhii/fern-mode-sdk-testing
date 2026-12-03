import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketCommentResponseModelRequest,
  ticketCommentResponseModelResponse,
} from '../../api/types/TicketCommentResponseModel';

export const TicketCommentResponseModel: core.serialization.Schema<
  TicketCommentResponseModel.Raw,
  ElevenLabs.TicketCommentResponseModel
> = ticketCommentResponseModelResponse;

export declare namespace TicketCommentResponseModel {
  export interface Raw {
    comment: string;
    created_at_unix_secs: number;
    owner_user_id: string | null;
  }
}
