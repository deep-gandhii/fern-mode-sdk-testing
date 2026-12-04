import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConversationTicketResponseModelRequest,
  agentConversationTicketResponseModelResponse,
} from '../../api/types/AgentConversationTicketResponseModel';
import type { AgentConversationTicketPriority } from './AgentConversationTicketPriority';
import type { AgentConversationTicketSource } from './AgentConversationTicketSource';
import type { AgentConversationTicketStatus } from './AgentConversationTicketStatus';
import type { TicketCommentResponseModel } from './TicketCommentResponseModel';
import type { TicketPriorityChangeResponseModel } from './TicketPriorityChangeResponseModel';
import type { TicketSearchMatchResponseModel } from './TicketSearchMatchResponseModel';
import type { TicketStatusChangeResponseModel } from './TicketStatusChangeResponseModel';
import type { TurnCommentResponseModel } from './TurnCommentResponseModel';

export const AgentConversationTicketResponseModel: core.serialization.Schema<
  AgentConversationTicketResponseModel.Raw,
  ElevenLabs.AgentConversationTicketResponseModel
> = agentConversationTicketResponseModelResponse;

export declare namespace AgentConversationTicketResponseModel {
  export interface Raw {
    agentqa_ticket_id: string;
    workspace_id: string;
    owner_user_id: string;
    agent_id: string;
    needs_clustering: boolean;
    title: string | null;
    issue_type?: unknown | null;
    labels: string[];
    conversation_ids: string[];
    first_seen_unix_secs: number | null;
    last_seen_unix_secs: number | null;
    qa_comment: string | null;
    ticket_comments: TicketCommentResponseModel.Raw[];
    turn_comments: TurnCommentResponseModel.Raw[];
    status: AgentConversationTicketStatus.Raw;
    priority: AgentConversationTicketPriority.Raw | null;
    priority_changes: TicketPriorityChangeResponseModel.Raw[];
    status_changes: TicketStatusChangeResponseModel.Raw[];
    merged_into_ticket_id?: string | null;
    source: AgentConversationTicketSource.Raw;
    assignee_user_id: string | null;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    search_match?: TicketSearchMatchResponseModel.Raw | null;
  }
}
