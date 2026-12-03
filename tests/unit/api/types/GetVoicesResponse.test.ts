import { describe, it, expect } from '@jest/globals';
import {
  getVoicesResponse,
  getVoicesResponseRequest,
  getVoicesResponseResponse,
} from '../../../../src/api/types/GetVoicesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetVoicesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      voices: [
        {
          voiceId: 'test-value',
          name: 'test-value',
          samples: [
            {
              sampleId: 'test-value',
              fileName: 'test-value',
              mimeType: 'test-value',
              sizeBytes: 1,
              hash: 'test-value',
              durationSecs: 1,
              removeBackgroundNoise: true,
              hasIsolatedAudio: true,
              hasIsolatedAudioPreview: true,
              speakerSeparation: {
                voiceId: 'test-value',
                sampleId: 'test-value',
                status: 'not_started',
                speakers: {
                  key: {
                    speakerId: 'test-value',
                    durationSecs: 1,
                    utterances: [{ start: 1, end: 1 }],
                  },
                },
                selectedSpeakerIds: ['test-value'],
              },
              trimStart: 1,
              trimEnd: 1,
            },
          ],
          category: 'generated',
          fineTuning: {
            isAllowedToFineTune: true,
            state: { key: 'not_started' },
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            manualVerificationRequested: true,
            language: 'test-value',
            progress: { key: 1 },
            message: { key: 'test-value' },
            datasetDurationSeconds: 1,
            verificationAttempts: [
              {
                text: 'test-value',
                dateUnix: 1,
                accepted: true,
                similarity: 1,
                levenshteinDistance: 1,
                recording: {
                  recordingId: 'test-value',
                  mimeType: 'test-value',
                  sizeBytes: 1,
                  uploadDateUnix: 1,
                  transcription: 'test-value',
                },
              },
            ],
            sliceIds: ['test-value'],
            manualVerification: {
              extraText: 'test-value',
              requestTimeUnix: 1,
              files: [
                {
                  fileId: 'test-value',
                  fileName: 'test-value',
                  mimeType: 'test-value',
                  sizeBytes: 1,
                  uploadDateUnix: 1,
                },
              ],
            },
            maxVerificationAttempts: 1,
            nextMaxVerificationAttemptsResetUnixMs: 1,
            finetuningState: {},
          },
          labels: { key: 'test-value' },
          description: 'test-value',
          previewUrl: 'test-value',
          availableForTiers: ['test-value'],
          settings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          sharing: {
            status: 'enabled',
            historyItemSampleId: 'test-value',
            dateUnix: 1,
            whitelistedEmails: ['test-value'],
            publicOwnerId: 'test-value',
            originalVoiceId: 'test-value',
            financialRewardsEnabled: true,
            freeUsersAllowed: true,
            liveModerationEnabled: true,
            rate: 1,
            fiatRate: 1,
            noticePeriod: 1,
            disableAtUnix: 1,
            voiceMixingAllowed: true,
            featured: true,
            category: 'generated',
            readerAppEnabled: true,
            imageUrl: 'test-value',
            banReason: 'test-value',
            likedByCount: 1,
            clonedByCount: 1,
            name: 'test-value',
            description: 'test-value',
            labels: { key: 'test-value' },
            reviewStatus: 'not_requested',
            reviewMessage: 'test-value',
            enabledInLibrary: true,
            instagramUsername: 'test-value',
            twitterUsername: 'test-value',
            youtubeUsername: 'test-value',
            tiktokUsername: 'test-value',
            moderationCheck: {
              dateCheckedUnix: 1,
              nameValue: 'test-value',
              nameCheck: true,
              descriptionValue: 'test-value',
              descriptionCheck: true,
              sampleIds: ['test-value'],
              sampleChecks: [1],
              captchaIds: ['test-value'],
              captchaChecks: [1],
            },
            readerRestrictedOn: [{ resourceType: 'read', resourceId: 'test-value' }],
          },
          highQualityBaseModelIds: ['test-value'],
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          collectionIds: ['test-value'],
          safetyControl: 'NONE',
          voiceVerification: {
            requiresVerification: true,
            isVerified: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            language: 'test-value',
            verificationAttempts: [
              {
                text: 'test-value',
                dateUnix: 1,
                accepted: true,
                similarity: 1,
                levenshteinDistance: 1,
                recording: {
                  recordingId: 'test-value',
                  mimeType: 'test-value',
                  sizeBytes: 1,
                  uploadDateUnix: 1,
                  transcription: 'test-value',
                },
              },
            ],
          },
          permissionOnResource: 'test-value',
          isOwner: true,
          isLegacy: true,
          isMixed: true,
          favoritedAtUnix: 1,
          createdAtUnix: 1,
          isBookmarked: true,
          recordingQuality: 'studio',
          labellingStatus: 'in_review',
          recordingQualityReason: 'test-value',
        },
      ],
    } as never;
    const wire = getVoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = getVoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
