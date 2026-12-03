import * as core from '../../core';
import { GuardrailsV1InputVersion, guardrailsV1InputVersion } from './GuardrailsV1InputVersion';
import { FocusGuardrail, focusGuardrail } from './FocusGuardrail';
import { PromptInjectionGuardrail, promptInjectionGuardrail } from './PromptInjectionGuardrail';
import { ContentGuardrailInput, contentGuardrailInput } from './ContentGuardrailInput';
import { CustomGuardrailInput, customGuardrailInput } from './CustomGuardrailInput';

export interface GuardrailsV1Input {
  version?: GuardrailsV1InputVersion;
  focus?: FocusGuardrail;
  promptInjection?: PromptInjectionGuardrail;
  content?: ContentGuardrailInput;
  /** Container for custom guardrails, matching ModerationGuardrail pattern */
  custom?: CustomGuardrailInput;
}
/**
 * zurg schema for the GuardrailsV1Input model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailsV1Input: core.serialization.Schema<any, GuardrailsV1Input> =
  core.serialization.object({
    version: core.serialization.lazy(() => guardrailsV1InputVersion).optional(),
    focus: core.serialization.lazy(() => focusGuardrail).optional(),
    promptInjection: core.serialization.property(
      'prompt_injection',
      core.serialization.lazy(() => promptInjectionGuardrail).optional(),
    ),
    content: core.serialization.lazy(() => contentGuardrailInput).optional(),
    custom: core.serialization.lazy(() => customGuardrailInput).optional(),
  });
export const guardrailsV1InputResponse = guardrailsV1Input;
export const guardrailsV1InputRequest = guardrailsV1Input;
