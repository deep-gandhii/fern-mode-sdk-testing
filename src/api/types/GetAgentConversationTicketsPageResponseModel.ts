import * as core from '../../core';
import {
  AgentConversationTicketResponseModel,
  agentConversationTicketResponseModel,
} from './AgentConversationTicketResponseModel';

export interface GetAgentConversationTicketsPageResponseModel {
  agentConversationTickets: AgentConversationTicketResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetAgentConversationTicketsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentConversationTicketsPageResponseModel: core.serialization.Schema<
  any,
  GetAgentConversationTicketsPageResponseModel
> = core.serialization.object({
  agentConversationTickets: core.serialization.property(
    'agent_conversation_tickets',
    core.serialization.list(core.serialization.lazy(() => agentConversationTicketResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAgentConversationTicketsPageResponseModelResponse =
  getAgentConversationTicketsPageResponseModel;
export const getAgentConversationTicketsPageResponseModelRequest =
  getAgentConversationTicketsPageResponseModel;
