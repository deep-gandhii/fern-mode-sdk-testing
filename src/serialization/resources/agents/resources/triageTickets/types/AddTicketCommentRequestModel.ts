import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  addTicketCommentRequestModelRequest,
  addTicketCommentRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/triageTickets/types/AddTicketCommentRequestModel';

export const AddTicketCommentRequestModel: core.serialization.Schema<
  AddTicketCommentRequestModel.Raw,
  ElevenLabs.agents.triageTickets.AddTicketCommentRequestModel
> = addTicketCommentRequestModelResponse;

export declare namespace AddTicketCommentRequestModel {
  export interface Raw {
    comment: string;
  }
}
