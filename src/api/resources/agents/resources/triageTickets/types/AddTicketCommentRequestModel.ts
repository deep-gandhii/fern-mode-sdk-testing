import * as core from '../../../../../../core';

export interface AddTicketCommentRequestModel {
  /** A comment discussing how to resolve the agent issue. */
  comment: string;
}
/**
 * zurg schema for the AddTicketCommentRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addTicketCommentRequestModel: core.serialization.Schema<
  any,
  AddTicketCommentRequestModel
> = core.serialization.object({
  comment: core.serialization.string(),
});
export const addTicketCommentRequestModelResponse = addTicketCommentRequestModel;
export const addTicketCommentRequestModelRequest = addTicketCommentRequestModel;
