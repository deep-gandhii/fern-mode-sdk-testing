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
import { StudioClient } from '../../../../../../src/api/resources/studio/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('StudioClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('createPodcast sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project: {
              project_id: 'test-value',
              name: 'test-value',
              create_date_unix: 1,
              created_by_user_id: 'test-value',
              default_title_voice_ref_id: 'test-value',
              default_paragraph_voice_ref_id: 'test-value',
              default_model_id: 'test-value',
              last_conversion_date_unix: 1,
              can_be_downloaded: true,
              title: 'test-value',
              author: 'test-value',
              description: 'test-value',
              genres: ['test-value'],
              cover_image_url: 'test-value',
              target_audience: 'children',
              language: 'test-value',
              content_type: 'test-value',
              original_publication_date: 'test-value',
              mature_content: true,
              isbn_number: 'test-value',
              volume_normalization: true,
              state: 'creating',
              access_level: 'admin',
              fiction: 'fiction',
              quality_check_on: true,
              quality_check_on_when_bulk_convert: true,
              creation_meta: { creation_progress: 1, status: 'draft', type: 'blank' },
              source_type: 'blank',
              chapters_enabled: true,
              captions_enabled: true,
              caption_style: {
                template: { key: 'test-value', label: 'test-value', requires_high_fps: true },
                text_font: 'test-value',
                text_scale: 1,
                text_color: 'test-value',
                text_align: 'start',
                text_style: 'normal',
                text_weight: 'normal',
                text_transform: 'none',
                text_blend_mode: 'normal',
                text_shadow: {
                  enabled: true,
                  color: 'test-value',
                  opacity: 1,
                  blur: 1,
                  offset_x: 1,
                  offset_y: 1,
                },
                text_outline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
                background_enabled: true,
                background_color: 'test-value',
                background_opacity: 1,
                background_blur: 1,
                background_border_radius: 1,
                word_highlights_enabled: true,
                word_highlights_color: 'test-value',
                word_highlights_background_color: 'test-value',
                word_highlights_opacity: 1,
                word_highlights_border_radius: 1,
                word_highlights_blur: 1,
                section_animation: { enter_type: 'none', exit_type: 'none' },
                word_animation: { enter_type: 'none', exit_type: 'none' },
                character_animation: { enter_type: 'none', exit_type: 'none' },
                cursor_enabled: true,
                width_pct: 1,
                horizontal_placement: { align: 'left', translate_pct: 1 },
                vertical_placement: { align: 'top', translate_pct: 1 },
                auto_break_enabled: true,
                max_lines_per_section: 1,
                max_words_per_line: 1,
              },
              caption_style_template_overrides: {
                key: {
                  template: { key: 'test-value', label: 'test-value', requires_high_fps: true },
                  text_font: 'test-value',
                  text_scale: 1,
                  text_color: 'test-value',
                  text_align: 'start',
                  text_style: 'normal',
                  text_weight: 'normal',
                  text_transform: 'none',
                  text_blend_mode: 'normal',
                  text_shadow: {
                    enabled: true,
                    color: 'test-value',
                    opacity: 1,
                    blur: 1,
                    offset_x: 1,
                    offset_y: 1,
                  },
                  text_outline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
                  background_enabled: true,
                  background_color: 'test-value',
                  background_opacity: 1,
                  background_blur: 1,
                  background_border_radius: 1,
                  word_highlights_enabled: true,
                  word_highlights_color: 'test-value',
                  word_highlights_background_color: 'test-value',
                  word_highlights_opacity: 1,
                  word_highlights_border_radius: 1,
                  word_highlights_blur: 1,
                  section_animation: { enter_type: 'none', exit_type: 'none' },
                  word_animation: { enter_type: 'none', exit_type: 'none' },
                  character_animation: { enter_type: 'none', exit_type: 'none' },
                  cursor_enabled: true,
                  width_pct: 1,
                  horizontal_placement: { align: 'left', translate_pct: 1 },
                  vertical_placement: { align: 'top', translate_pct: 1 },
                  auto_break_enabled: true,
                  max_lines_per_section: 1,
                  max_words_per_line: 1,
                },
              },
              public_share_id: 'test-value',
              aspect_ratio: '16:9',
              agent_settings: { tool_settings: { key: { skip_confirmation: true } } },
              default_title_voice_id: 'test-value',
              default_paragraph_voice_id: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new StudioClient({ baseUrl } as BaseClientOptions);
    const result = await service.createPodcast({
      safetyIdentifier: 'test-value',
      ...{
        modelId: 'test-value',
        mode: {
          conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
          type: 'conversation',
        },
        source: { type: 'text', text: 'test-value' },
        qualityPreset: 'standard',
        durationScale: 'short',
        language: 'test-value',
        intro: 'test-value',
        outro: 'test-value',
        instructionsPrompt: 'test-value',
        highlights: ['test-value'],
        callbackUrl: 'test-value',
        applyTextNormalization: 'auto',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['safety-identifier']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      model_id: 'test-value',
      mode: {
        conversation: { host_voice_id: 'test-value', guest_voice_id: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      quality_preset: 'standard',
      duration_scale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructions_prompt: 'test-value',
      highlights: ['test-value'],
      callback_url: 'test-value',
      apply_text_normalization: 'auto',
    });
    expect(result).toEqual({
      project: {
        projectId: 'test-value',
        name: 'test-value',
        createDateUnix: 1,
        createdByUserId: 'test-value',
        defaultTitleVoiceRefId: 'test-value',
        defaultParagraphVoiceRefId: 'test-value',
        defaultModelId: 'test-value',
        lastConversionDateUnix: 1,
        canBeDownloaded: true,
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        coverImageUrl: 'test-value',
        targetAudience: 'children',
        language: 'test-value',
        contentType: 'test-value',
        originalPublicationDate: 'test-value',
        matureContent: true,
        isbnNumber: 'test-value',
        volumeNormalization: true,
        state: 'creating',
        accessLevel: 'admin',
        fiction: 'fiction',
        qualityCheckOn: true,
        qualityCheckOnWhenBulkConvert: true,
        creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
        sourceType: 'blank',
        chaptersEnabled: true,
        captionsEnabled: true,
        captionStyle: {
          template: { key: 'test-value', label: 'test-value', requiresHighFps: true },
          textFont: 'test-value',
          textScale: 1,
          textColor: 'test-value',
          textAlign: 'start',
          textStyle: 'normal',
          textWeight: 'normal',
          textTransform: 'none',
          textBlendMode: 'normal',
          textShadow: {
            enabled: true,
            color: 'test-value',
            opacity: 1,
            blur: 1,
            offsetX: 1,
            offsetY: 1,
          },
          textOutline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
          backgroundEnabled: true,
          backgroundColor: 'test-value',
          backgroundOpacity: 1,
          backgroundBlur: 1,
          backgroundBorderRadius: 1,
          wordHighlightsEnabled: true,
          wordHighlightsColor: 'test-value',
          wordHighlightsBackgroundColor: 'test-value',
          wordHighlightsOpacity: 1,
          wordHighlightsBorderRadius: 1,
          wordHighlightsBlur: 1,
          sectionAnimation: { enterType: 'none', exitType: 'none' },
          wordAnimation: { enterType: 'none', exitType: 'none' },
          characterAnimation: { enterType: 'none', exitType: 'none' },
          cursorEnabled: true,
          widthPct: 1,
          horizontalPlacement: { align: 'left', translatePct: 1 },
          verticalPlacement: { align: 'top', translatePct: 1 },
          autoBreakEnabled: true,
          maxLinesPerSection: 1,
          maxWordsPerLine: 1,
        },
        captionStyleTemplateOverrides: {
          key: {
            template: { key: 'test-value', label: 'test-value', requiresHighFps: true },
            textFont: 'test-value',
            textScale: 1,
            textColor: 'test-value',
            textAlign: 'start',
            textStyle: 'normal',
            textWeight: 'normal',
            textTransform: 'none',
            textBlendMode: 'normal',
            textShadow: {
              enabled: true,
              color: 'test-value',
              opacity: 1,
              blur: 1,
              offsetX: 1,
              offsetY: 1,
            },
            textOutline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
            backgroundEnabled: true,
            backgroundColor: 'test-value',
            backgroundOpacity: 1,
            backgroundBlur: 1,
            backgroundBorderRadius: 1,
            wordHighlightsEnabled: true,
            wordHighlightsColor: 'test-value',
            wordHighlightsBackgroundColor: 'test-value',
            wordHighlightsOpacity: 1,
            wordHighlightsBorderRadius: 1,
            wordHighlightsBlur: 1,
            sectionAnimation: { enterType: 'none', exitType: 'none' },
            wordAnimation: { enterType: 'none', exitType: 'none' },
            characterAnimation: { enterType: 'none', exitType: 'none' },
            cursorEnabled: true,
            widthPct: 1,
            horizontalPlacement: { align: 'left', translatePct: 1 },
            verticalPlacement: { align: 'top', translatePct: 1 },
            autoBreakEnabled: true,
            maxLinesPerSection: 1,
            maxWordsPerLine: 1,
          },
        },
        publicShareId: 'test-value',
        aspectRatio: '16:9',
        agentSettings: { toolSettings: { key: { skipConfirmation: true } } },
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
      },
    });
  });

  it('createPodcast decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new StudioClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createPodcast({
        safetyIdentifier: 'test-value',
        ...{
          modelId: 'test-value',
          mode: {
            conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
            type: 'conversation',
          },
          source: { type: 'text', text: 'test-value' },
          qualityPreset: 'standard',
          durationScale: 'short',
          language: 'test-value',
          intro: 'test-value',
          outro: 'test-value',
          instructionsPrompt: 'test-value',
          highlights: ['test-value'],
          callbackUrl: 'test-value',
          applyTextNormalization: 'auto',
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
  });
});
