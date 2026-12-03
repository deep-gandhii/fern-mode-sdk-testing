import {
  CreateTeamInviteRequestRole,
  createTeamInviteRequestRole,
} from '../../types/CreateTeamInviteRequestRole';

export interface CreateTeamInviteRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The email address to invite. */
  email: string;
  /** The role the invitee joins with: 'workspace_admin' or 'workspace_member'. */
  role?: CreateTeamInviteRequestRole;
}
