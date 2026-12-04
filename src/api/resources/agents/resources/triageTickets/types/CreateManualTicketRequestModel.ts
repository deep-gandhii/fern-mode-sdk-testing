import * as core from '../../../../../../core';
import {
  AgentConversationTicketPriority,
  agentConversationTicketPriority,
} from '../../../../../types/AgentConversationTicketPriority';

export interface CreateManualTicketRequestModel {
  /** One-line headline shown in the issues list. Defaults to one derived from qa_comment. */
  title?: string;
  /** What the agent issue is about, e.g. a follow-up task for the agent. */
  qaComment: string;
  /** How urgently the agent issue needs attention. */
  priority?: AgentConversationTicketPriority;
}
/**
 * zurg schema for the CreateManualTicketRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createManualTicketRequestModel: core.serialization.Schema<
  any,
  CreateManualTicketRequestModel
> = core.serialization.object({
  title: core.serialization.string().optional(),
  qaComment: core.serialization.property('qa_comment', core.serialization.string()),
  priority: core.serialization.lazy(() => agentConversationTicketPriority).optional(),
});
export const createManualTicketRequestModelResponse = createManualTicketRequestModel;
export const createManualTicketRequestModelRequest = createManualTicketRequestModel;
