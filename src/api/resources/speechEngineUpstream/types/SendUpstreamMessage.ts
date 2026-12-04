import * as core from '../../../../core';
import { AgentResponse as _AgentResponse, agentResponse } from '../../../types/AgentResponse';
import { Pong as _Pong, pong } from '../../../types/Pong';

export type SendUpstreamMessage = SendUpstreamMessage.AgentResponse | SendUpstreamMessage.Pong;

export namespace SendUpstreamMessage {
  export interface AgentResponse extends _AgentResponse {
    type: 'agent_response';
  }
  export interface Pong extends _Pong {
    type: 'pong';
  }
}

export const sendUpstreamMessage: core.serialization.Schema<any, SendUpstreamMessage> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    agent_response: core.serialization.lazyObject(
      () => agentResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    pong: core.serialization.lazyObject(
      () => pong as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const sendUpstreamMessageResponse = sendUpstreamMessage;
export const sendUpstreamMessageRequest = sendUpstreamMessage;
