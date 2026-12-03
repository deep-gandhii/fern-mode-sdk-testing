import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  createTeamInviteRequestRequest,
  createTeamInviteRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/team/resources/invites/types/CreateTeamInviteRequest';
import type { CreateTeamInviteRequestRole } from './CreateTeamInviteRequestRole';

export const CreateTeamInviteRequest: core.serialization.Schema<
  CreateTeamInviteRequest.Raw,
  ElevenLabs.reception.team.invites.CreateTeamInviteRequest
> = createTeamInviteRequestResponse as unknown as core.serialization.Schema<
  CreateTeamInviteRequest.Raw,
  ElevenLabs.reception.team.invites.CreateTeamInviteRequest
>;

export declare namespace CreateTeamInviteRequest {
  export interface Raw {
    email: string;
    role?: CreateTeamInviteRequestRole.Raw | null;
  }
}
