import * as core from '../../core';
import {
  TicketCommentResponseModel,
  ticketCommentResponseModel,
} from './TicketCommentResponseModel';
import { TurnCommentResponseModel, turnCommentResponseModel } from './TurnCommentResponseModel';
import {
  AgentConversationTicketStatus,
  agentConversationTicketStatus,
} from './AgentConversationTicketStatus';
import {
  AgentConversationTicketPriority,
  agentConversationTicketPriority,
} from './AgentConversationTicketPriority';
import {
  TicketPriorityChangeResponseModel,
  ticketPriorityChangeResponseModel,
} from './TicketPriorityChangeResponseModel';
import {
  TicketStatusChangeResponseModel,
  ticketStatusChangeResponseModel,
} from './TicketStatusChangeResponseModel';
import {
  AgentConversationTicketSource,
  agentConversationTicketSource,
} from './AgentConversationTicketSource';
import {
  TicketSearchMatchResponseModel,
  ticketSearchMatchResponseModel,
} from './TicketSearchMatchResponseModel';

export interface AgentConversationTicketResponseModel {
  agentqaTicketId: string;
  workspaceId: string;
  ownerUserId: string;
  agentId: string;
  needsClustering: boolean;
  /** One-line headline for the agent issue. None only on issues created before titles existed. */
  title?: string;
  /** Always null. Issue types are labels, written as `issue_type:<value>`. */
  issueType?: unknown;
  labels: string[];
  conversationIds: string[];
  firstSeenUnixSecs?: number;
  lastSeenUnixSecs?: number;
  qaComment?: string;
  ticketComments: TicketCommentResponseModel[];
  turnComments: TurnCommentResponseModel[];
  status: AgentConversationTicketStatus;
  priority?: AgentConversationTicketPriority;
  priorityChanges: TicketPriorityChangeResponseModel[];
  statusChanges: TicketStatusChangeResponseModel[];
  /** The agent issue this one was merged into, set while its status is 'merged'. */
  mergedIntoTicketId?: string;
  source: AgentConversationTicketSource;
  assigneeUserId?: string;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  /** Where the list's `search` query matched. Set only on searched lists. */
  searchMatch?: TicketSearchMatchResponseModel;
}
/**
 * zurg schema for the AgentConversationTicketResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentConversationTicketResponseModel: core.serialization.Schema<
  any,
  AgentConversationTicketResponseModel
> = core.serialization.object({
  agentqaTicketId: core.serialization.property('agentqa_ticket_id', core.serialization.string()),
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  ownerUserId: core.serialization.property('owner_user_id', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  needsClustering: core.serialization.property('needs_clustering', core.serialization.boolean()),
  title: core.serialization.string().optional(),
  issueType: core.serialization.property('issue_type', core.serialization.unknown().optional()),
  labels: core.serialization.list(core.serialization.string()),
  conversationIds: core.serialization.property(
    'conversation_ids',
    core.serialization.list(core.serialization.string()),
  ),
  firstSeenUnixSecs: core.serialization.property(
    'first_seen_unix_secs',
    core.serialization.number().optional(),
  ),
  lastSeenUnixSecs: core.serialization.property(
    'last_seen_unix_secs',
    core.serialization.number().optional(),
  ),
  qaComment: core.serialization.property('qa_comment', core.serialization.string().optional()),
  ticketComments: core.serialization.property(
    'ticket_comments',
    core.serialization.list(core.serialization.lazy(() => ticketCommentResponseModel)),
  ),
  turnComments: core.serialization.property(
    'turn_comments',
    core.serialization.list(core.serialization.lazy(() => turnCommentResponseModel)),
  ),
  status: core.serialization.lazy(() => agentConversationTicketStatus),
  priority: core.serialization.lazy(() => agentConversationTicketPriority).optional(),
  priorityChanges: core.serialization.property(
    'priority_changes',
    core.serialization.list(core.serialization.lazy(() => ticketPriorityChangeResponseModel)),
  ),
  statusChanges: core.serialization.property(
    'status_changes',
    core.serialization.list(core.serialization.lazy(() => ticketStatusChangeResponseModel)),
  ),
  mergedIntoTicketId: core.serialization.property(
    'merged_into_ticket_id',
    core.serialization.string().optional(),
  ),
  source: core.serialization.lazy(() => agentConversationTicketSource),
  assigneeUserId: core.serialization.property(
    'assignee_user_id',
    core.serialization.string().optional(),
  ),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  updatedAtUnixSecs: core.serialization.property(
    'updated_at_unix_secs',
    core.serialization.number(),
  ),
  searchMatch: core.serialization.property(
    'search_match',
    core.serialization.lazy(() => ticketSearchMatchResponseModel).optional(),
  ),
});
export const agentConversationTicketResponseModelResponse = agentConversationTicketResponseModel;
export const agentConversationTicketResponseModelRequest = agentConversationTicketResponseModel;
