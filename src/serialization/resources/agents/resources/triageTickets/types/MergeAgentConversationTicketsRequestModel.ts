import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mergeAgentConversationTicketsRequestModelRequest,
  mergeAgentConversationTicketsRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/triageTickets/types/MergeAgentConversationTicketsRequestModel';

export const MergeAgentConversationTicketsRequestModel: core.serialization.Schema<
  MergeAgentConversationTicketsRequestModel.Raw,
  ElevenLabs.agents.triageTickets.MergeAgentConversationTicketsRequestModel
> = mergeAgentConversationTicketsRequestModelResponse;

export declare namespace MergeAgentConversationTicketsRequestModel {
  export interface Raw {
    source_ticket_ids: string[];
  }
}
