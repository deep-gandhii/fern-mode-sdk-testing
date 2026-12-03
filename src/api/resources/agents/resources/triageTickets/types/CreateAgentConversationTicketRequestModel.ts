import * as core from '../../../../../../core';
import {
  TurnCommentRequestModel,
  turnCommentRequestModel,
} from '../../../../../types/TurnCommentRequestModel';
import {
  AgentConversationTicketPriority,
  agentConversationTicketPriority,
} from '../../../../../types/AgentConversationTicketPriority';

export interface CreateAgentConversationTicketRequestModel {
  /** Conversation this agent issue is about. */
  conversationId: string;
  /** One-line headline shown in the issues list. Defaults to one derived from the comments, falling back to the conversation's summary title. Ignored when the comment is added to the conversation's open issue. */
  title?: string;
  /** The problem this agent issue is about, covering the whole conversation rather than a single turn. */
  qaComment?: string;
  /** Optional turn-level comments on what went wrong. */
  turnComments?: TurnCommentRequestModel[];
  /** How urgently the agent issue needs attention. If the conversation already has an open issue, it is raised to this priority when lower. */
  priority?: AgentConversationTicketPriority;
}
/**
 * zurg schema for the CreateAgentConversationTicketRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentConversationTicketRequestModel: core.serialization.Schema<
  any,
  CreateAgentConversationTicketRequestModel
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  title: core.serialization.string().optional(),
  qaComment: core.serialization.property('qa_comment', core.serialization.string().optional()),
  turnComments: core.serialization.property(
    'turn_comments',
    core.serialization.list(core.serialization.lazy(() => turnCommentRequestModel)).optional(),
  ),
  priority: core.serialization.lazy(() => agentConversationTicketPriority).optional(),
});
export const createAgentConversationTicketRequestModelResponse =
  createAgentConversationTicketRequestModel;
export const createAgentConversationTicketRequestModelRequest =
  createAgentConversationTicketRequestModel;
