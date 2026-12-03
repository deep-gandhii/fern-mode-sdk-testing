import * as core from '../../core';
import {
  SipColdConferenceTransferConfigInputTransferDestination,
  sipColdConferenceTransferConfigInputTransferDestination,
} from './SipColdConferenceTransferConfigInputTransferDestination';

export interface SipColdConferenceTransferConfigInput {
  transferDestination: SipColdConferenceTransferConfigInputTransferDestination;
}
/**
 * zurg schema for the SipColdConferenceTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipColdConferenceTransferConfigInput: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigInput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => sipColdConferenceTransferConfigInputTransferDestination),
  ),
});
export const sipColdConferenceTransferConfigInputResponse = sipColdConferenceTransferConfigInput;
export const sipColdConferenceTransferConfigInputRequest = sipColdConferenceTransferConfigInput;
