import * as core from '../../core';
import { TicketSearchMatchField, ticketSearchMatchField } from './TicketSearchMatchField';

export interface TicketSearchMatchResponseModel {
  field: TicketSearchMatchField;
  /** Whitespace-collapsed excerpt around the match, with an ellipsis where it was cut. */
  snippet: string;
  /** Offset of the match in `snippet`. */
  highlightStart: number;
  /** Exclusive end offset of the match in `snippet`. */
  highlightEnd: number;
  /** The commented turn, set when `field` is 'turn_comment'. */
  turnIndex?: number;
}
/**
 * zurg schema for the TicketSearchMatchResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSearchMatchResponseModel: core.serialization.Schema<
  any,
  TicketSearchMatchResponseModel
> = core.serialization.object({
  field: core.serialization.lazy(() => ticketSearchMatchField),
  snippet: core.serialization.string(),
  highlightStart: core.serialization.property('highlight_start', core.serialization.number()),
  highlightEnd: core.serialization.property('highlight_end', core.serialization.number()),
  turnIndex: core.serialization.property('turn_index', core.serialization.number().optional()),
});
export const ticketSearchMatchResponseModelResponse = ticketSearchMatchResponseModel;
export const ticketSearchMatchResponseModelRequest = ticketSearchMatchResponseModel;
