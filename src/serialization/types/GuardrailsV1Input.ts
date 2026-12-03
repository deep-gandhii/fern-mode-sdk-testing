import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailsV1InputRequest,
  guardrailsV1InputResponse,
} from '../../api/types/GuardrailsV1Input';
import type { ContentGuardrailInput } from './ContentGuardrailInput';
import type { CustomGuardrailInput } from './CustomGuardrailInput';
import type { FocusGuardrail } from './FocusGuardrail';
import type { GuardrailsV1InputVersion } from './GuardrailsV1InputVersion';
import type { PromptInjectionGuardrail } from './PromptInjectionGuardrail';

export const GuardrailsV1Input: core.serialization.Schema<
  GuardrailsV1Input.Raw,
  ElevenLabs.GuardrailsV1Input
> = guardrailsV1InputResponse;

export declare namespace GuardrailsV1Input {
  export interface Raw {
    version?: GuardrailsV1InputVersion.Raw | null;
    focus?: FocusGuardrail.Raw | null;
    prompt_injection?: PromptInjectionGuardrail.Raw | null;
    content?: ContentGuardrailInput.Raw | null;
    custom?: CustomGuardrailInput.Raw | null;
  }
}
