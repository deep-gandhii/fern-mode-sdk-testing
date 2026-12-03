import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  streamEnvelopeEventRequest,
  streamEnvelopeEventResponse,
} from '../../api/types/StreamEnvelopeEvent';
import type { AgentChatResponsePartClientEvent as _AgentChatResponsePartClientEvent } from './AgentChatResponsePartClientEvent';
import type { AgentReasoningResponsePartClientEvent as _AgentReasoningResponsePartClientEvent } from './AgentReasoningResponsePartClientEvent';
import type { AgentResponseClientEvent as _AgentResponseClientEvent } from './AgentResponseClientEvent';
import type { AgentToolRequestStreamedEvent as _AgentToolRequestStreamedEvent } from './AgentToolRequestStreamedEvent';
import type { AgentToolResponseStreamedEvent as _AgentToolResponseStreamedEvent } from './AgentToolResponseStreamedEvent';
import type { ClientToolCallEvent as _ClientToolCallEvent } from './ClientToolCallEvent';
import type { StreamEndedEvent as _StreamEndedEvent } from './StreamEndedEvent';

export const StreamEnvelopeEvent: core.serialization.Schema<
  StreamEnvelopeEvent.Raw,
  ElevenLabs.StreamEnvelopeEvent
> = streamEnvelopeEventResponse;

export declare namespace StreamEnvelopeEvent {
  export type Raw =
    | StreamEnvelopeEvent.StreamEnded
    | StreamEnvelopeEvent.AgentChatResponsePart
    | StreamEnvelopeEvent.AgentReasoningResponsePart
    | StreamEnvelopeEvent.AgentResponse
    | StreamEnvelopeEvent.AgentToolRequest
    | StreamEnvelopeEvent.AgentToolResponse
    | StreamEnvelopeEvent.ClientToolCall;

  export interface StreamEnded extends _StreamEndedEvent.Raw {
    type: 'stream_ended';
  }
  export interface AgentChatResponsePart extends _AgentChatResponsePartClientEvent.Raw {
    type: 'agent_chat_response_part';
  }
  export interface AgentReasoningResponsePart extends _AgentReasoningResponsePartClientEvent.Raw {
    type: 'agent_reasoning_response_part';
  }
  export interface AgentResponse extends _AgentResponseClientEvent.Raw {
    type: 'agent_response';
  }
  export interface AgentToolRequest extends _AgentToolRequestStreamedEvent.Raw {
    type: 'agent_tool_request';
  }
  export interface AgentToolResponse extends _AgentToolResponseStreamedEvent.Raw {
    type: 'agent_tool_response';
  }
  export interface ClientToolCall extends _ClientToolCallEvent.Raw {
    type: 'client_tool_call';
  }
}
