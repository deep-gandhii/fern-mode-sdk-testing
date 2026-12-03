import * as core from '../../../../../../core';

export interface MergeAgentConversationTicketsRequestModel {
  /** Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue. */
  sourceTicketIds: string[];
}
/**
 * zurg schema for the MergeAgentConversationTicketsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergeAgentConversationTicketsRequestModel: core.serialization.Schema<
  any,
  MergeAgentConversationTicketsRequestModel
> = core.serialization.object({
  sourceTicketIds: core.serialization.property(
    'source_ticket_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const mergeAgentConversationTicketsRequestModelResponse =
  mergeAgentConversationTicketsRequestModel;
export const mergeAgentConversationTicketsRequestModelRequest =
  mergeAgentConversationTicketsRequestModel;
