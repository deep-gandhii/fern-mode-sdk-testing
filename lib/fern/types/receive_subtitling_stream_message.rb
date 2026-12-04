# frozen_string_literal: true

module Fern
  module Types
    module ReceiveSubtitlingStreamMessage
      extend ::Fern::Internal::Types::Union

      discriminant :message_type
      member -> { ::Fern::Types::SubtitlingSessionStarted }, key: 'session_started'
      member -> { ::Fern::Types::SubtitlingStatus }, key: 'status'
      member -> { ::Fern::Types::SubtitlingPartialTranscript }, key: 'partial_transcript'
      member -> { ::Fern::Types::SubtitlingFinalTranscript }, key: 'final_transcript'
      member -> { ::Fern::Types::SubtitlingPartialSubtitle }, key: 'partial_subtitle'
      member -> { ::Fern::Types::SubtitlingCommittedSubtitle }, key: 'committed_subtitle'
      member -> { ::Fern::Types::SubtitlingError }, key: 'error'
      member -> { ::Fern::Types::SubtitlingAuthError }, key: 'auth_error'
      member -> { ::Fern::Types::SubtitlingRateLimitedError }, key: 'rate_limited'
      member -> { ::Fern::Types::SubtitlingQueueOverflowError }, key: 'queue_overflow'
      member -> { ::Fern::Types::SubtitlingInputError }, key: 'input_error'
      member -> { ::Fern::Types::SubtitlingTranscriberError }, key: 'transcriber_error'
      member -> { ::Fern::Types::SubtitlingTranslationError }, key: 'translation_error'
      member -> { ::Fern::Types::SubtitlingQuotaExceededError }, key: 'quota_exceeded'
      member -> { ::Fern::Types::SubtitlingPaymentIssueError }, key: 'payment_issue'
      member -> { ::Fern::Types::SubtitlingUnacceptedTermsError }, key: 'unaccepted_terms'

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
