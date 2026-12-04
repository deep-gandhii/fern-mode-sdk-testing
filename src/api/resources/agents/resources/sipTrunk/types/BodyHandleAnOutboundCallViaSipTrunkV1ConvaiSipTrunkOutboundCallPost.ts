import * as core from '../../../../../../core';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from '../../../../../types/ConversationInitiationClientDataRequestInput';
import {
  TelephonyCallConfigInput,
  telephonyCallConfigInput,
} from '../../../../../types/TelephonyCallConfigInput';

export interface BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost {
  agentId: string;
  agentPhoneNumberId: string;
  toNumber: string;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
  telephonyCallConfig?: TelephonyCallConfigInput;
}
/**
 * zurg schema for the BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost: core.serialization.Schema<
  any,
  BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  agentPhoneNumberId: core.serialization.property(
    'agent_phone_number_id',
    core.serialization.string(),
  ),
  toNumber: core.serialization.property('to_number', core.serialization.string()),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
  ),
  telephonyCallConfig: core.serialization.property(
    'telephony_call_config',
    core.serialization.lazy(() => telephonyCallConfigInput).optional(),
  ),
});
export const bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse =
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost;
export const bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest =
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost;
