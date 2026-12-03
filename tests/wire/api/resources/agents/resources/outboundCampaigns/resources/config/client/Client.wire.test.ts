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
import { ConfigClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/config/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ConfigClient (wire)', () => {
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
            version: 1,
            config: {
              policy: {
                timezone: 'test-value',
                retry: {
                  retry_delay_seconds: 1,
                  max_short_retries: 0,
                  max_total_calls: 1,
                  max_callbacks: 0,
                  max_redirects: 0,
                  interval_placement: 'start',
                  rotate_step_seconds: 1,
                  max_consecutive_failures_per_number: 1,
                },
                calling_periods: [
                  { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                ],
                date_overrides: [
                  {
                    start_date: 'test-value',
                    end_date: 'test-value',
                    intervals: [{ start: 'test-value', end: 'test-value' }],
                    name: 'test-value',
                  },
                ],
                data_collection: {
                  callback_time: 'test-value',
                  redirect_phone_number: 'test-value',
                  stop: 'test-value',
                  mappings: { key: 'test-value' },
                },
                followup_context: {
                  call_type: true,
                  previous_conversation_id: true,
                  previous_summary: true,
                  previous_transcript: true,
                },
              },
              agent_policies: {
                key: {
                  timezone: 'test-value',
                  retry: {
                    retry_delay_seconds: 1,
                    max_short_retries: 0,
                    max_total_calls: 1,
                    max_callbacks: 0,
                    max_redirects: 0,
                    interval_placement: 'start',
                    rotate_step_seconds: 1,
                    max_consecutive_failures_per_number: 1,
                  },
                  calling_periods: [
                    { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                  ],
                  date_overrides: [
                    {
                      start_date: 'test-value',
                      end_date: 'test-value',
                      intervals: [{ start: 'test-value', end: 'test-value' }],
                      name: 'test-value',
                    },
                  ],
                  data_collection: {
                    callback_time: 'test-value',
                    redirect_phone_number: 'test-value',
                    stop: 'test-value',
                    mappings: { key: 'test-value' },
                  },
                  followup_context: {
                    call_type: true,
                    previous_conversation_id: true,
                    previous_summary: true,
                    previous_transcript: true,
                  },
                },
              },
              whatsapp_voice_policy: {
                timezone: 'test-value',
                retry: {
                  retry_delay_seconds: 1,
                  max_short_retries: 0,
                  max_total_calls: 1,
                  max_callbacks: 0,
                  max_redirects: 0,
                  interval_placement: 'start',
                  rotate_step_seconds: 1,
                  max_consecutive_failures_per_number: 1,
                },
                calling_periods: [
                  { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                ],
                date_overrides: [
                  {
                    start_date: 'test-value',
                    end_date: 'test-value',
                    intervals: [{ start: 'test-value', end: 'test-value' }],
                    name: 'test-value',
                  },
                ],
                data_collection: {
                  callback_time: 'test-value',
                  redirect_phone_number: 'test-value',
                  stop: 'test-value',
                  mappings: { key: 'test-value' },
                },
                followup_context: {
                  call_type: true,
                  previous_conversation_id: true,
                  previous_summary: true,
                  previous_transcript: true,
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);
    const result = await service.get();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      version: 1,
      config: {
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        agentPolicies: {
          key: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              intervalPlacement: 'start',
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dateOverrides: [
              {
                startDate: 'test-value',
                endDate: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
        },
        whatsappVoicePolicy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);

    await expect(service.get()).rejects.toBeInstanceOf(UnprocessableEntityError);
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            version: 1,
            config: {
              policy: {
                timezone: 'test-value',
                retry: {
                  retry_delay_seconds: 1,
                  max_short_retries: 0,
                  max_total_calls: 1,
                  max_callbacks: 0,
                  max_redirects: 0,
                  interval_placement: 'start',
                  rotate_step_seconds: 1,
                  max_consecutive_failures_per_number: 1,
                },
                calling_periods: [
                  { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                ],
                date_overrides: [
                  {
                    start_date: 'test-value',
                    end_date: 'test-value',
                    intervals: [{ start: 'test-value', end: 'test-value' }],
                    name: 'test-value',
                  },
                ],
                data_collection: {
                  callback_time: 'test-value',
                  redirect_phone_number: 'test-value',
                  stop: 'test-value',
                  mappings: { key: 'test-value' },
                },
                followup_context: {
                  call_type: true,
                  previous_conversation_id: true,
                  previous_summary: true,
                  previous_transcript: true,
                },
              },
              agent_policies: {
                key: {
                  timezone: 'test-value',
                  retry: {
                    retry_delay_seconds: 1,
                    max_short_retries: 0,
                    max_total_calls: 1,
                    max_callbacks: 0,
                    max_redirects: 0,
                    interval_placement: 'start',
                    rotate_step_seconds: 1,
                    max_consecutive_failures_per_number: 1,
                  },
                  calling_periods: [
                    { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                  ],
                  date_overrides: [
                    {
                      start_date: 'test-value',
                      end_date: 'test-value',
                      intervals: [{ start: 'test-value', end: 'test-value' }],
                      name: 'test-value',
                    },
                  ],
                  data_collection: {
                    callback_time: 'test-value',
                    redirect_phone_number: 'test-value',
                    stop: 'test-value',
                    mappings: { key: 'test-value' },
                  },
                  followup_context: {
                    call_type: true,
                    previous_conversation_id: true,
                    previous_summary: true,
                    previous_transcript: true,
                  },
                },
              },
              whatsapp_voice_policy: {
                timezone: 'test-value',
                retry: {
                  retry_delay_seconds: 1,
                  max_short_retries: 0,
                  max_total_calls: 1,
                  max_callbacks: 0,
                  max_redirects: 0,
                  interval_placement: 'start',
                  rotate_step_seconds: 1,
                  max_consecutive_failures_per_number: 1,
                },
                calling_periods: [
                  { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
                ],
                date_overrides: [
                  {
                    start_date: 'test-value',
                    end_date: 'test-value',
                    intervals: [{ start: 'test-value', end: 'test-value' }],
                    name: 'test-value',
                  },
                ],
                data_collection: {
                  callback_time: 'test-value',
                  redirect_phone_number: 'test-value',
                  stop: 'test-value',
                  mappings: { key: 'test-value' },
                },
                followup_context: {
                  call_type: true,
                  previous_conversation_id: true,
                  previous_summary: true,
                  previous_transcript: true,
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);
    const result = await service.update({
      expectedVersion: 1,
      config: {
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        agentPolicies: {
          key: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              intervalPlacement: 'start',
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dateOverrides: [
              {
                startDate: 'test-value',
                endDate: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
        },
        whatsappVoicePolicy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(JSON.parse(init.body as string)).toEqual({
      expected_version: 1,
      config: {
        policy: {
          timezone: 'test-value',
          retry: {
            retry_delay_seconds: 1,
            max_short_retries: 0,
            max_total_calls: 1,
            max_callbacks: 0,
            max_redirects: 0,
            interval_placement: 'start',
            rotate_step_seconds: 1,
            max_consecutive_failures_per_number: 1,
          },
          calling_periods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          date_overrides: [
            {
              start_date: 'test-value',
              end_date: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          data_collection: {
            callback_time: 'test-value',
            redirect_phone_number: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followup_context: {
            call_type: true,
            previous_conversation_id: true,
            previous_summary: true,
            previous_transcript: true,
          },
        },
        agent_policies: {
          key: {
            timezone: 'test-value',
            retry: {
              retry_delay_seconds: 1,
              max_short_retries: 0,
              max_total_calls: 1,
              max_callbacks: 0,
              max_redirects: 0,
              interval_placement: 'start',
              rotate_step_seconds: 1,
              max_consecutive_failures_per_number: 1,
            },
            calling_periods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            date_overrides: [
              {
                start_date: 'test-value',
                end_date: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            data_collection: {
              callback_time: 'test-value',
              redirect_phone_number: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followup_context: {
              call_type: true,
              previous_conversation_id: true,
              previous_summary: true,
              previous_transcript: true,
            },
          },
        },
        whatsapp_voice_policy: {
          timezone: 'test-value',
          retry: {
            retry_delay_seconds: 1,
            max_short_retries: 0,
            max_total_calls: 1,
            max_callbacks: 0,
            max_redirects: 0,
            interval_placement: 'start',
            rotate_step_seconds: 1,
            max_consecutive_failures_per_number: 1,
          },
          calling_periods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          date_overrides: [
            {
              start_date: 'test-value',
              end_date: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          data_collection: {
            callback_time: 'test-value',
            redirect_phone_number: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followup_context: {
            call_type: true,
            previous_conversation_id: true,
            previous_summary: true,
            previous_transcript: true,
          },
        },
      },
    });
    expect(result).toEqual({
      version: 1,
      config: {
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        agentPolicies: {
          key: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              intervalPlacement: 'start',
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dateOverrides: [
              {
                startDate: 'test-value',
                endDate: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
        },
        whatsappVoicePolicy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            intervalPlacement: 'start',
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [
            {
              startDate: 'test-value',
              endDate: 'test-value',
              intervals: [{ start: 'test-value', end: 'test-value' }],
              name: 'test-value',
            },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
      },
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update({
        expectedVersion: 1,
        config: {
          policy: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              intervalPlacement: 'start',
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dateOverrides: [
              {
                startDate: 'test-value',
                endDate: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
          agentPolicies: {
            key: {
              timezone: 'test-value',
              retry: {
                retryDelaySeconds: 1,
                maxShortRetries: 0,
                maxTotalCalls: 1,
                maxCallbacks: 0,
                maxRedirects: 0,
                intervalPlacement: 'start',
                rotateStepSeconds: 1,
                maxConsecutiveFailuresPerNumber: 1,
              },
              callingPeriods: [
                { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
              ],
              dateOverrides: [
                {
                  startDate: 'test-value',
                  endDate: 'test-value',
                  intervals: [{ start: 'test-value', end: 'test-value' }],
                  name: 'test-value',
                },
              ],
              dataCollection: {
                callbackTime: 'test-value',
                redirectPhoneNumber: 'test-value',
                stop: 'test-value',
                mappings: { key: 'test-value' },
              },
              followupContext: {
                callType: true,
                previousConversationId: true,
                previousSummary: true,
                previousTranscript: true,
              },
            },
          },
          whatsappVoicePolicy: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              intervalPlacement: 'start',
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dateOverrides: [
              {
                startDate: 'test-value',
                endDate: 'test-value',
                intervals: [{ start: 'test-value', end: 'test-value' }],
                name: 'test-value',
              },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
