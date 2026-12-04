import * as core from '../../core';
import { GuardrailsV1OutputVersion, guardrailsV1OutputVersion } from './GuardrailsV1OutputVersion';
import { FocusGuardrail, focusGuardrail } from './FocusGuardrail';
import { PromptInjectionGuardrail, promptInjectionGuardrail } from './PromptInjectionGuardrail';
import { ContentGuardrailOutput, contentGuardrailOutput } from './ContentGuardrailOutput';
import { CustomGuardrailOutput, customGuardrailOutput } from './CustomGuardrailOutput';

export interface GuardrailsV1Output {
  version?: GuardrailsV1OutputVersion;
  focus?: FocusGuardrail;
  promptInjection?: PromptInjectionGuardrail;
  content?: ContentGuardrailOutput;
  /** Container for custom guardrails, matching ModerationGuardrail pattern */
  custom?: CustomGuardrailOutput;
}
/**
 * zurg schema for the GuardrailsV1Output model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailsV1Output: core.serialization.Schema<any, GuardrailsV1Output> =
  core.serialization.object({
    version: core.serialization.lazy(() => guardrailsV1OutputVersion).optional(),
    focus: core.serialization.lazy(() => focusGuardrail).optional(),
    promptInjection: core.serialization.property(
      'prompt_injection',
      core.serialization.lazy(() => promptInjectionGuardrail).optional(),
    ),
    content: core.serialization.lazy(() => contentGuardrailOutput).optional(),
    custom: core.serialization.lazy(() => customGuardrailOutput).optional(),
  });
export const guardrailsV1OutputResponse = guardrailsV1Output;
export const guardrailsV1OutputRequest = guardrailsV1Output;
