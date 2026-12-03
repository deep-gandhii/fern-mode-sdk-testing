import * as core from '../../../../../../../../core';
import {
  CreateTeamInviteRequestRole,
  createTeamInviteRequestRole,
} from './CreateTeamInviteRequestRole';
import { CreateTeamInviteRequest } from '../client/requests/CreateTeamInviteRequest';

export type { CreateTeamInviteRequest };
/**
 * zurg schema for the CreateTeamInviteRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTeamInviteRequest = core.serialization.object({
  email: core.serialization.string(),
  role: core.serialization.lazy(() => createTeamInviteRequestRole).optional(),
});
export const createTeamInviteRequestResponse = createTeamInviteRequest;
export const createTeamInviteRequestRequest = createTeamInviteRequest;
