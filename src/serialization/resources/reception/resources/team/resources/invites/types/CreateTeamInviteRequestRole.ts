import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { createTeamInviteRequestRole } from '../../../../../../../../api/resources/reception/resources/team/resources/invites/types/CreateTeamInviteRequestRole';

export const CreateTeamInviteRequestRole: core.serialization.Schema<
  CreateTeamInviteRequestRole.Raw,
  ElevenLabs.reception.team.invites.CreateTeamInviteRequestRole
> = createTeamInviteRequestRole;

export declare namespace CreateTeamInviteRequestRole {
  export type Raw = 'workspace_admin' | 'workspace_member';
}
