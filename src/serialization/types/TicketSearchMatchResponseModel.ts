import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSearchMatchResponseModelRequest,
  ticketSearchMatchResponseModelResponse,
} from '../../api/types/TicketSearchMatchResponseModel';
import type { TicketSearchMatchField } from './TicketSearchMatchField';

export const TicketSearchMatchResponseModel: core.serialization.Schema<
  TicketSearchMatchResponseModel.Raw,
  ElevenLabs.TicketSearchMatchResponseModel
> = ticketSearchMatchResponseModelResponse;

export declare namespace TicketSearchMatchResponseModel {
  export interface Raw {
    field: TicketSearchMatchField.Raw;
    snippet: string;
    highlight_start: number;
    highlight_end: number;
    turn_index?: number | null;
  }
}
