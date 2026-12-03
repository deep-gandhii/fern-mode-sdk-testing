import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  systemToolConfigOutputParamsRequest,
  systemToolConfigOutputParamsResponse,
} from '../../api/types/SystemToolConfigOutputParams';
import type { EndCallToolConfig as _EndCallToolConfig } from './EndCallToolConfig';
import type { EndProcedureToolConfig as _EndProcedureToolConfig } from './EndProcedureToolConfig';
import type { KnowledgeBaseRagToolConfig as _KnowledgeBaseRagToolConfig } from './KnowledgeBaseRagToolConfig';
import type { KnowledgeBaseToolConfig as _KnowledgeBaseToolConfig } from './KnowledgeBaseToolConfig';
import type { LanguageDetectionToolConfig as _LanguageDetectionToolConfig } from './LanguageDetectionToolConfig';
import type { PlayDtmfToolConfig as _PlayDtmfToolConfig } from './PlayDtmfToolConfig';
import type { SkipTurnToolConfig as _SkipTurnToolConfig } from './SkipTurnToolConfig';
import type { StartProcedureToolConfig as _StartProcedureToolConfig } from './StartProcedureToolConfig';
import type { TransferToAgentToolConfigOutput as _TransferToAgentToolConfigOutput } from './TransferToAgentToolConfigOutput';
import type { TransferToNumberToolConfigOutput as _TransferToNumberToolConfigOutput } from './TransferToNumberToolConfigOutput';
import type { VoicemailDetectionToolConfig as _VoicemailDetectionToolConfig } from './VoicemailDetectionToolConfig';

export const SystemToolConfigOutputParams: core.serialization.Schema<
  SystemToolConfigOutputParams.Raw,
  ElevenLabs.SystemToolConfigOutputParams
> = systemToolConfigOutputParamsResponse;

export declare namespace SystemToolConfigOutputParams {
  export type Raw =
    | SystemToolConfigOutputParams.EndCall
    | SystemToolConfigOutputParams.LanguageDetection
    | SystemToolConfigOutputParams.TransferToAgent
    | SystemToolConfigOutputParams.TransferToNumber
    | SystemToolConfigOutputParams.SkipTurn
    | SystemToolConfigOutputParams.PlayKeypadTouchTone
    | SystemToolConfigOutputParams.VoicemailDetection
    | SystemToolConfigOutputParams.KnowledgeBaseRag
    | SystemToolConfigOutputParams.KnowledgeBase
    | SystemToolConfigOutputParams.StartProcedure
    | SystemToolConfigOutputParams.EndProcedure;

  export interface EndCall extends _EndCallToolConfig.Raw {
    system_tool_type: 'end_call';
  }
  export interface LanguageDetection extends _LanguageDetectionToolConfig.Raw {
    system_tool_type: 'language_detection';
  }
  export interface TransferToAgent extends _TransferToAgentToolConfigOutput.Raw {
    system_tool_type: 'transfer_to_agent';
  }
  export interface TransferToNumber extends _TransferToNumberToolConfigOutput.Raw {
    system_tool_type: 'transfer_to_number';
  }
  export interface SkipTurn extends _SkipTurnToolConfig.Raw {
    system_tool_type: 'skip_turn';
  }
  export interface PlayKeypadTouchTone extends _PlayDtmfToolConfig.Raw {
    system_tool_type: 'play_keypad_touch_tone';
  }
  export interface VoicemailDetection extends _VoicemailDetectionToolConfig.Raw {
    system_tool_type: 'voicemail_detection';
  }
  export interface KnowledgeBaseRag extends _KnowledgeBaseRagToolConfig.Raw {
    system_tool_type: 'knowledge_base_rag';
  }
  export interface KnowledgeBase extends _KnowledgeBaseToolConfig.Raw {
    system_tool_type: 'knowledge_base';
  }
  export interface StartProcedure extends _StartProcedureToolConfig.Raw {
    system_tool_type: 'start_procedure';
  }
  export interface EndProcedure extends _EndProcedureToolConfig.Raw {
    system_tool_type: 'end_procedure';
  }
}
