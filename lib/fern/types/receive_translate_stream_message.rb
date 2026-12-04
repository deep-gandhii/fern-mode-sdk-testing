# frozen_string_literal: true

module Fern
  module Types
    module ReceiveTranslateStreamMessage
      extend ::Fern::Internal::Types::Union

      discriminant :message_type
      member -> { ::Fern::Types::TranslateSessionStarted }, key: 'session_started'
      member -> { ::Fern::Types::TranslateStatus }, key: 'status'
      member -> { ::Fern::Types::TranslatePartialTranscript }, key: 'partial_transcript'
      member -> { ::Fern::Types::TranslateFinalTranscript }, key: 'final_transcript'
      member -> { ::Fern::Types::TranslateTranslation }, key: 'translation'
      member -> { ::Fern::Types::TranslateAudio }, key: 'audio'
      member -> { ::Fern::Types::TranslateError }, key: 'error'
      member -> { ::Fern::Types::TranslateAuthError }, key: 'auth_error'
      member -> { ::Fern::Types::TranslateRateLimitedError }, key: 'rate_limited'
      member -> { ::Fern::Types::TranslateQueueOverflowError }, key: 'queue_overflow'
      member -> { ::Fern::Types::TranslateInputError }, key: 'input_error'
      member -> { ::Fern::Types::TranslateTranscriberError }, key: 'transcriber_error'
      member -> { ::Fern::Types::TranslateTranslationError }, key: 'translation_error'
      member -> { ::Fern::Types::TranslateAudioOutputError }, key: 'audio_output_error'
      member -> { ::Fern::Types::TranslateQuotaExceededError }, key: 'quota_exceeded'
      member -> { ::Fern::Types::TranslatePaymentIssueError }, key: 'payment_issue'
      member -> { ::Fern::Types::TranslateUnacceptedTermsError }, key: 'unaccepted_terms'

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
