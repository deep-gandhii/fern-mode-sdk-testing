import * as core from '../../core';
import { SubAgentOutput, subAgentOutput } from './SubAgentOutput';
import { SelfSubagent, selfSubagent } from './SelfSubagent';

export interface SubagentConfigOutput {
  /** Agents this agent can hand a single turn to. */
  agents?: SubAgentOutput[];
  /** Lets this agent hand a single turn to a fresh copy of itself. */
  selfSubagent?: SelfSubagent;
}
/**
 * zurg schema for the SubagentConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subagentConfigOutput: core.serialization.Schema<any, SubagentConfigOutput> =
  core.serialization.object({
    agents: core.serialization.list(core.serialization.lazy(() => subAgentOutput)).optional(),
    selfSubagent: core.serialization.property(
      'self_subagent',
      core.serialization.lazy(() => selfSubagent).optional(),
    ),
  });
export const subagentConfigOutputResponse = subagentConfigOutput;
export const subagentConfigOutputRequest = subagentConfigOutput;
