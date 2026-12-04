import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subagentConfigOutputRequest,
  subagentConfigOutputResponse,
} from '../../api/types/SubagentConfigOutput';
import type { SelfSubagent } from './SelfSubagent';
import type { SubAgentOutput } from './SubAgentOutput';

export const SubagentConfigOutput: core.serialization.Schema<
  SubagentConfigOutput.Raw,
  ElevenLabs.SubagentConfigOutput
> = subagentConfigOutputResponse;

export declare namespace SubagentConfigOutput {
  export interface Raw {
    agents?: SubAgentOutput.Raw[] | null;
    self_subagent?: SelfSubagent.Raw | null;
  }
}
