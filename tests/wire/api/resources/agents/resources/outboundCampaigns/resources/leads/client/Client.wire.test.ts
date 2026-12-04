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
import { LeadsClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LeadsClient (wire)', () => {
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
            leads: [
              {
                lead_id: 'test-value',
                recipient_id: 'test-value',
                phone_number: 'test-value',
                phone_numbers: ['test-value'],
                phone_numbers_index: 1,
                timezone_override: 'test-value',
                user_id: 'test-value',
                attempt_count: 1,
                failure_count: 1,
                callback_count: 1,
                redirect_count: 1,
                do_not_call: true,
                terminal_disposition: 'campaign_ended',
                created_at_unix: 1,
                updated_at_unix: 1,
                dynamic_variables: { key: {} },
                overrides: {
                  language: 'test-value',
                  first_message: 'test-value',
                  prompt: 'test-value',
                  voice_id: 'test-value',
                },
                delivery: {
                  status: 'pending',
                  stage: 'queued',
                  sent_at_unix: 1,
                  delivered_at_unix: 1,
                  read_at_unix: 1,
                  replied_at_unix: 1,
                  failed_at_unix: 1,
                  error_message: 'test-value',
                },
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      pageSize: 1,
      search: 'test-value',
      status: 'in_progress',
      disposition: [],
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('in_progress');
    // 'disposition' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('disposition')).toBe(false);
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      leads: [
        {
          leadId: 'test-value',
          recipientId: 'test-value',
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          phoneNumbersIndex: 1,
          timezoneOverride: 'test-value',
          userId: 'test-value',
          attemptCount: 1,
          failureCount: 1,
          callbackCount: 1,
          redirectCount: 1,
          doNotCall: true,
          terminalDisposition: 'campaign_ended',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          dynamicVariables: { key: {} },
          overrides: {
            language: 'test-value',
            firstMessage: 'test-value',
            prompt: 'test-value',
            voiceId: 'test-value',
          },
          delivery: {
            status: 'pending',
            stage: 'queued',
            sentAtUnix: 1,
            deliveredAtUnix: 1,
            readAtUnix: 1,
            repliedAtUnix: 1,
            failedAtUnix: 1,
            errorMessage: 'test-value',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        pageSize: 1,
        search: 'test-value',
        status: 'in_progress',
        disposition: [],
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            lead_id: 'test-value',
            recipient_id: 'test-value',
            phone_number: 'test-value',
            phone_numbers: ['test-value'],
            phone_numbers_index: 1,
            timezone_override: 'test-value',
            user_id: 'test-value',
            attempt_count: 1,
            failure_count: 1,
            callback_count: 1,
            redirect_count: 1,
            do_not_call: true,
            terminal_disposition: 'campaign_ended',
            created_at_unix: 1,
            updated_at_unix: 1,
            dynamic_variables: { key: {} },
            overrides: {
              language: 'test-value',
              first_message: 'test-value',
              prompt: 'test-value',
              voice_id: 'test-value',
            },
            delivery: {
              status: 'pending',
              stage: 'queued',
              sent_at_unix: 1,
              delivered_at_unix: 1,
              read_at_unix: 1,
              replied_at_unix: 1,
              failed_at_unix: 1,
              error_message: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            lead_id: 'test-value',
            has_calls_in_flight: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      leadId: 'test-value',
      hasCallsInFlight: true,
    });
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
  });
});
