import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSearchMatchField } from '../../api/types/TicketSearchMatchField';

export const TicketSearchMatchField: core.serialization.Schema<
  TicketSearchMatchField.Raw,
  ElevenLabs.TicketSearchMatchField
> = ticketSearchMatchField;

export declare namespace TicketSearchMatchField {
  export type Raw = 'title' | 'description' | 'comment' | 'turn_comment';
}
