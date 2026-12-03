import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest,
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse,
} from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult';
import type { DummyToolResultModel as _DummyToolResultModel } from './DummyToolResultModel';
import type { EndCallToolResultModel as _EndCallToolResultModel } from './EndCallToolResultModel';
import type { EndProcedureToolResultErrorModel as _EndProcedureToolResultErrorModel } from './EndProcedureToolResultErrorModel';
import type { EndProcedureToolResultSuccessModel as _EndProcedureToolResultSuccessModel } from './EndProcedureToolResultSuccessModel';
import type { KnowledgeBaseRagToolResultModel as _KnowledgeBaseRagToolResultModel } from './KnowledgeBaseRagToolResultModel';
import type { KnowledgeBaseToolResultModel as _KnowledgeBaseToolResultModel } from './KnowledgeBaseToolResultModel';
import type { LanguageDetectionToolResultModel as _LanguageDetectionToolResultModel } from './LanguageDetectionToolResultModel';
import type { PlayDtmfResultErrorModel as _PlayDtmfResultErrorModel } from './PlayDtmfResultErrorModel';
import type { PlayDtmfResultSuccessModel as _PlayDtmfResultSuccessModel } from './PlayDtmfResultSuccessModel';
import type { SkipTurnToolResponseModel as _SkipTurnToolResponseModel } from './SkipTurnToolResponseModel';
import type { StartProcedureToolResultErrorModel as _StartProcedureToolResultErrorModel } from './StartProcedureToolResultErrorModel';
import type { StartProcedureToolResultSuccessModel as _StartProcedureToolResultSuccessModel } from './StartProcedureToolResultSuccessModel';
import type { TestToolResultModel as _TestToolResultModel } from './TestToolResultModel';
import type { TransferToAgentToolResultErrorModel as _TransferToAgentToolResultErrorModel } from './TransferToAgentToolResultErrorModel';
import type { TransferToAgentToolResultSuccessModelOutput as _TransferToAgentToolResultSuccessModelOutput } from './TransferToAgentToolResultSuccessModelOutput';
import type { TransferToNumberResultAmazonConnectSuccessModel as _TransferToNumberResultAmazonConnectSuccessModel } from './TransferToNumberResultAmazonConnectSuccessModel';
import type { TransferToNumberResultErrorModel as _TransferToNumberResultErrorModel } from './TransferToNumberResultErrorModel';
import type { TransferToNumberResultExotelSuccessModel as _TransferToNumberResultExotelSuccessModel } from './TransferToNumberResultExotelSuccessModel';
import type { TransferToNumberResultSipSuccessModel as _TransferToNumberResultSipSuccessModel } from './TransferToNumberResultSipSuccessModel';
import type { TransferToNumberResultTwilioSuccessModel as _TransferToNumberResultTwilioSuccessModel } from './TransferToNumberResultTwilioSuccessModel';
import type { VoiceMailDetectionResultSuccessModel as _VoiceMailDetectionResultSuccessModel } from './VoiceMailDetectionResultSuccessModel';

export const ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult
> = conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult {
  export type Raw =
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndCallSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.LanguageDetectionSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToAgentSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToAgentError
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberTwilioSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberSipSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberExotelSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberAmazonConnectSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberError
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.SkipTurnSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.PlayDtmfSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.PlayDtmfError
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.VoicemailDetectionSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TestingToolResult
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.KnowledgeBaseRagSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.KnowledgeBaseSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.StartProcedureSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.StartProcedureError
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndProcedureSuccess
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndProcedureError
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.Dummy;

  export interface EndCallSuccess extends _EndCallToolResultModel.Raw {
    result_type: 'end_call_success';
  }
  export interface LanguageDetectionSuccess extends _LanguageDetectionToolResultModel.Raw {
    result_type: 'language_detection_success';
  }
  export interface TransferToAgentSuccess extends _TransferToAgentToolResultSuccessModelOutput.Raw {
    result_type: 'transfer_to_agent_success';
  }
  export interface TransferToAgentError extends _TransferToAgentToolResultErrorModel.Raw {
    result_type: 'transfer_to_agent_error';
  }
  export interface TransferToNumberTwilioSuccess
    extends _TransferToNumberResultTwilioSuccessModel.Raw {
    result_type: 'transfer_to_number_twilio_success';
  }
  export interface TransferToNumberSipSuccess extends _TransferToNumberResultSipSuccessModel.Raw {
    result_type: 'transfer_to_number_sip_success';
  }
  export interface TransferToNumberExotelSuccess
    extends _TransferToNumberResultExotelSuccessModel.Raw {
    result_type: 'transfer_to_number_exotel_success';
  }
  export interface TransferToNumberAmazonConnectSuccess
    extends _TransferToNumberResultAmazonConnectSuccessModel.Raw {
    result_type: 'transfer_to_number_amazon_connect_success';
  }
  export interface TransferToNumberError extends _TransferToNumberResultErrorModel.Raw {
    result_type: 'transfer_to_number_error';
  }
  export interface SkipTurnSuccess extends _SkipTurnToolResponseModel.Raw {
    result_type: 'skip_turn_success';
  }
  export interface PlayDtmfSuccess extends _PlayDtmfResultSuccessModel.Raw {
    result_type: 'play_dtmf_success';
  }
  export interface PlayDtmfError extends _PlayDtmfResultErrorModel.Raw {
    result_type: 'play_dtmf_error';
  }
  export interface VoicemailDetectionSuccess extends _VoiceMailDetectionResultSuccessModel.Raw {
    result_type: 'voicemail_detection_success';
  }
  export interface TestingToolResult extends _TestToolResultModel.Raw {
    result_type: 'testing_tool_result';
  }
  export interface KnowledgeBaseRagSuccess extends _KnowledgeBaseRagToolResultModel.Raw {
    result_type: 'knowledge_base_rag_success';
  }
  export interface KnowledgeBaseSuccess extends _KnowledgeBaseToolResultModel.Raw {
    result_type: 'knowledge_base_success';
  }
  export interface StartProcedureSuccess extends _StartProcedureToolResultSuccessModel.Raw {
    result_type: 'start_procedure_success';
  }
  export interface StartProcedureError extends _StartProcedureToolResultErrorModel.Raw {
    result_type: 'start_procedure_error';
  }
  export interface EndProcedureSuccess extends _EndProcedureToolResultSuccessModel.Raw {
    result_type: 'end_procedure_success';
  }
  export interface EndProcedureError extends _EndProcedureToolResultErrorModel.Raw {
    result_type: 'end_procedure_error';
  }
  export interface Dummy extends _DummyToolResultModel.Raw {
    result_type: 'dummy';
  }
}
