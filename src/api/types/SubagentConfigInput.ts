import * as core from '../../core';
import { SubAgentInput, subAgentInput } from './SubAgentInput';
import { SelfSubagent, selfSubagent } from './SelfSubagent';

export interface SubagentConfigInput {
  /** Agents this agent can hand a single turn to. */
  agents?: SubAgentInput[];
  /** Lets this agent hand a single turn to a fresh copy of itself. */
  selfSubagent?: SelfSubagent;
}
/**
 * zurg schema for the SubagentConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subagentConfigInput: core.serialization.Schema<any, SubagentConfigInput> =
  core.serialization.object({
    agents: core.serialization.list(core.serialization.lazy(() => subAgentInput)).optional(),
    selfSubagent: core.serialization.property(
      'self_subagent',
      core.serialization.lazy(() => selfSubagent).optional(),
    ),
  });
export const subagentConfigInputResponse = subagentConfigInput;
export const subagentConfigInputRequest = subagentConfigInput;
