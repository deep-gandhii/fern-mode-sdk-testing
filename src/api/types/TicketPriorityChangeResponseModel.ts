import * as core from '../../core';
import {
  AgentConversationTicketPriority,
  agentConversationTicketPriority,
} from './AgentConversationTicketPriority';

export interface TicketPriorityChangeResponseModel {
  priority?: AgentConversationTicketPriority;
  changedByUserId: string;
  changedAtUnixSecs: number;
}
/**
 * zurg schema for the TicketPriorityChangeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketPriorityChangeResponseModel: core.serialization.Schema<
  any,
  TicketPriorityChangeResponseModel
> = core.serialization.object({
  priority: core.serialization.lazy(() => agentConversationTicketPriority).optional(),
  changedByUserId: core.serialization.property('changed_by_user_id', core.serialization.string()),
  changedAtUnixSecs: core.serialization.property(
    'changed_at_unix_secs',
    core.serialization.number(),
  ),
});
export const ticketPriorityChangeResponseModelResponse = ticketPriorityChangeResponseModel;
export const ticketPriorityChangeResponseModelRequest = ticketPriorityChangeResponseModel;
