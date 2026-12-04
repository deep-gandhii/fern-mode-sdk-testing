import * as core from '../../core';
import {
  AgentConversationTicketStatus,
  agentConversationTicketStatus,
} from './AgentConversationTicketStatus';

export interface TicketStatusChangeResponseModel {
  status: AgentConversationTicketStatus;
  changedByUserId?: string;
  changedAtUnixSecs: number;
}
/**
 * zurg schema for the TicketStatusChangeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketStatusChangeResponseModel: core.serialization.Schema<
  any,
  TicketStatusChangeResponseModel
> = core.serialization.object({
  status: core.serialization.lazy(() => agentConversationTicketStatus),
  changedByUserId: core.serialization.property(
    'changed_by_user_id',
    core.serialization.string().optional(),
  ),
  changedAtUnixSecs: core.serialization.property(
    'changed_at_unix_secs',
    core.serialization.number(),
  ),
});
export const ticketStatusChangeResponseModelResponse = ticketStatusChangeResponseModel;
export const ticketStatusChangeResponseModelRequest = ticketStatusChangeResponseModel;
