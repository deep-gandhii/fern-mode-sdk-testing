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
import { SummariesClient } from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SummariesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            key: {
              status: 'success',
              data: {
                id: 'test-value',
                name: 'test-value',
                metadata: { created_at_unix_secs: 1, last_updated_at_unix_secs: 1, size_bytes: 1 },
                supported_usages: ['prompt'],
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                  anonymous_access_level_override: 'admin',
                  access_source: 'creator',
                },
                folder_parent_id: 'test-value',
                chunking_override: {
                  max_chunk_size: 1,
                  overlap_percentage: 1,
                  custom_separators: ['test-value'],
                },
                folder_path: [{ id: 'test-value' }],
                dependent_agents: [
                  {
                    referenced_resource_ids: ['test-value'],
                    id: 'test-value',
                    name: 'test-value',
                    created_at_unix_secs: 1,
                    access_level: 'admin',
                    type: 'available',
                  },
                ],
                type: 'url',
                url: 'test-value',
                auto_sync_info: {
                  minimum_frequency_days: 1,
                  auto_remove: true,
                  consec_failures: 0,
                  next_refresh_by: 1,
                },
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ documentIds: [] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    // 'document_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('document_ids')).toBe(false);
    expect(result).toEqual({
      key: {
        status: 'success',
        data: {
          id: 'test-value',
          name: 'test-value',
          metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
          supportedUsages: ['prompt'],
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
            anonymousAccessLevelOverride: 'admin',
            accessSource: 'creator',
          },
          folderParentId: 'test-value',
          chunkingOverride: {
            maxChunkSize: 1,
            overlapPercentage: 1,
            customSeparators: ['test-value'],
          },
          folderPath: [{ id: 'test-value' }],
          dependentAgents: [
            {
              referencedResourceIds: ['test-value'],
              id: 'test-value',
              name: 'test-value',
              createdAtUnixSecs: 1,
              accessLevel: 'admin',
              type: 'available',
            },
          ],
          type: 'url',
          url: 'test-value',
          autoSyncInfo: {
            minimumFrequencyDays: 1,
            autoRemove: true,
            consecFailures: 0,
            nextRefreshBy: 1,
          },
        },
      },
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ documentIds: [] })).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
