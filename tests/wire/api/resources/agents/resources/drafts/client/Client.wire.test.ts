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
import { DraftsClient } from '../../../../../../../../src/api/resources/agents/resources/drafts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DraftsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      branchId: 'test-value',
      ...{
        conversationConfig: { key: {} },
        platformSettings: { key: {} },
        workflow: {
          edges: {
            key: {
              source: 'test-value',
              target: 'test-value',
              forwardCondition: { label: 'test-value', type: 'unconditional' },
              backwardCondition: { label: 'test-value', type: 'unconditional' },
              reroutes: [{ x: 1, y: 1 }],
            },
          },
          nodes: { key: { position: { x: 1, y: 1 }, edgeOrder: ['test-value'], type: 'start' } },
          preventSubagentLoops: true,
        },
        name: 'test-value',
        tags: ['test-value'],
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      conversation_config: { key: {} },
      platform_settings: { key: {} },
      workflow: {
        edges: {
          key: {
            source: 'test-value',
            target: 'test-value',
            forward_condition: { label: 'test-value', type: 'unconditional' },
            backward_condition: { label: 'test-value', type: 'unconditional' },
            reroutes: [{ x: 1, y: 1 }],
          },
        },
        nodes: { key: { position: { x: 1, y: 1 }, edge_order: ['test-value'], type: 'start' } },
        prevent_subagent_loops: true,
      },
      name: 'test-value',
      tags: ['test-value'],
    });
    expect(result).toEqual({});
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

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        branchId: 'test-value',
        ...{
          conversationConfig: { key: {} },
          platformSettings: { key: {} },
          workflow: {
            edges: {
              key: {
                source: 'test-value',
                target: 'test-value',
                forwardCondition: { label: 'test-value', type: 'unconditional' },
                backwardCondition: { label: 'test-value', type: 'unconditional' },
                reroutes: [{ x: 1, y: 1 }],
              },
            },
            nodes: { key: { position: { x: 1, y: 1 }, edgeOrder: ['test-value'], type: 'start' } },
            preventSubagentLoops: true,
          },
          name: 'test-value',
          tags: ['test-value'],
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { branchId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(result).toEqual({});
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', { branchId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });
});
