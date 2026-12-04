import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { ServiceAccountsClient } from '../../../../../../src/api/resources/serviceAccounts/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ServiceAccountsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            'service-accounts': [
              {
                service_account_user_id: 'test-value',
                name: 'test-value',
                created_at_unix: 1,
                'api-keys': [
                  {
                    name: 'test-value',
                    hint: 'test-value',
                    key_id: 'test-value',
                    service_account_user_id: 'test-value',
                    created_at_unix: 1,
                    is_disabled: true,
                    permissions: ['text_to_speech'],
                    disable_reason: 'trial_ended',
                    character_limit: 1,
                    character_count: 1,
                    hashed_xi_api_key: 'test-value',
                    allowed_ips: ['test-value'],
                    third_party_disable_allowed: true,
                    platform_limits: {
                      credits: { limit: 1, usage: 1 },
                      pvc: { limit: 1 },
                      concurrency: { limit: 1 },
                      dubbing_concurrency: { limit: 1 },
                      music_concurrency: { limit: 1 },
                    },
                    expires_at_unix: 1,
                  },
                ],
                default_sharing_groups: [
                  {
                    group: {
                      name: 'test-value',
                      id: 'test-value',
                      members: ['test-value'],
                      permissions: ['text_to_speech'],
                      group_usage_limit: 1,
                      group_pvc_limit: 1,
                      group_concurrency_limit: 1,
                      group_dubbing_concurrency_limit: 1,
                      group_music_concurrency_limit: 1,
                      character_count: 1,
                      is_scim_synced: true,
                      scim_group: {
                        scim_external_id: 'test-value',
                        display_name: 'test-value',
                        created_at_unix: 1,
                        updated_at_unix: 1,
                        seat_type: 'workspace_admin',
                      },
                      scim_frozen: true,
                    },
                    permission_level: 'admin',
                  },
                ],
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      serviceAccounts: [
        {
          serviceAccountUserId: 'test-value',
          name: 'test-value',
          createdAtUnix: 1,
          apiKeys: [
            {
              name: 'test-value',
              hint: 'test-value',
              keyId: 'test-value',
              serviceAccountUserId: 'test-value',
              createdAtUnix: 1,
              isDisabled: true,
              permissions: ['text_to_speech'],
              disableReason: 'trial_ended',
              characterLimit: 1,
              characterCount: 1,
              hashedXiApiKey: 'test-value',
              allowedIps: ['test-value'],
              thirdPartyDisableAllowed: true,
              platformLimits: {
                credits: { limit: 1, usage: 1 },
                pvc: { limit: 1 },
                concurrency: { limit: 1 },
                dubbingConcurrency: { limit: 1 },
                musicConcurrency: { limit: 1 },
              },
              expiresAtUnix: 1,
            },
          ],
          defaultSharingGroups: [
            {
              group: {
                name: 'test-value',
                id: 'test-value',
                members: ['test-value'],
                permissions: ['text_to_speech'],
                groupUsageLimit: 1,
                groupPvcLimit: 1,
                groupConcurrencyLimit: 1,
                groupDubbingConcurrencyLimit: 1,
                groupMusicConcurrencyLimit: 1,
                characterCount: 1,
                isScimSynced: true,
                scimGroup: {
                  scimExternalId: 'test-value',
                  displayName: 'test-value',
                  createdAtUnix: 1,
                  updatedAtUnix: 1,
                  seatType: 'workspace_admin',
                },
                scimFrozen: true,
              },
              permissionLevel: 'admin',
            },
          ],
        },
      ],
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ 'service-account-user-id': 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      default_sharing_groups: [{ group_id: 'test-value', permission_level: 'admin' }],
    });
    expect(result).toEqual({ serviceAccountUserId: 'test-value' });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
