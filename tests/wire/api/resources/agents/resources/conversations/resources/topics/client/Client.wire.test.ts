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
import { TopicsClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/topics/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TopicsClient (wire)', () => {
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
            topics: [
              {
                topic_id: 'test-value',
                label: 'test-value',
                description: 'test-value',
                conversation_count: 1,
                parent_topic_id: 'test-value',
                x_2d: 1,
                y_2d: 1,
                metrics: {
                  conversation_count: 1,
                  sentiment: {
                    sentiment: { count: 1, sum: 1, min: 1, max: 1 },
                    frustration: { count: 1, sum: 1, min: 1, max: 1 },
                    positive_count: 1,
                    neutral_count: 1,
                    negative_count: 1,
                  },
                  evaluation_criteria: [
                    {
                      criteria_id: 'test-value',
                      success_count: 1,
                      failure_count: 1,
                      unknown_count: 1,
                    },
                  ],
                },
                success_rate: 1,
              },
            ],
            window_start_unix_secs: 1,
            window_end_unix_secs: 1,
            aggregated_run_count: 1,
            has_more: true,
            next_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TopicsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', {
      pageSize: 1,
      sortBy: 'conversations',
      sortDirection: 'asc',
      fromUnixSecs: 1,
      toUnixSecs: 1,
      includeEvaluationCriteria: true,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('conversations');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('from_unix_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('to_unix_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('include_evaluation_criteria')).toBe('true');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: {
            conversationCount: 1,
            sentiment: {
              sentiment: { count: 1, sum: 1, min: 1, max: 1 },
              frustration: { count: 1, sum: 1, min: 1, max: 1 },
              positiveCount: 1,
              neutralCount: 1,
              negativeCount: 1,
            },
            evaluationCriteria: [
              { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
            ],
          },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 1,
      windowEndUnixSecs: 1,
      aggregatedRunCount: 1,
      hasMore: true,
      nextCursor: 'test-value',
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

    const service = new TopicsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', {
        pageSize: 1,
        sortBy: 'conversations',
        sortDirection: 'asc',
        fromUnixSecs: 1,
        toUnixSecs: 1,
        includeEvaluationCriteria: true,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
