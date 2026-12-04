import * as core from '../../core';

export interface TicketCommentResponseModel {
  comment: string;
  createdAtUnixSecs: number;
  ownerUserId?: string;
}
/**
 * zurg schema for the TicketCommentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketCommentResponseModel: core.serialization.Schema<
  any,
  TicketCommentResponseModel
> = core.serialization.object({
  comment: core.serialization.string(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  ownerUserId: core.serialization.property('owner_user_id', core.serialization.string().optional()),
});
export const ticketCommentResponseModelResponse = ticketCommentResponseModel;
export const ticketCommentResponseModelRequest = ticketCommentResponseModel;
