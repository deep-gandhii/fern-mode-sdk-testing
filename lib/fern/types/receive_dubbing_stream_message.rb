# frozen_string_literal: true

module Fern
  module Types
    module ReceiveDubbingStreamMessage
      extend ::Fern::Internal::Types::Union

      discriminant :message_type
      member -> { ::Fern::Types::DubbingSessionStarted }, key: 'session_started'
      member -> { ::Fern::Types::DubbingStatus }, key: 'status'
      member -> { ::Fern::Types::DubbingPartialTranscript }, key: 'partial_transcript'
      member -> { ::Fern::Types::DubbingCommittedTranscript }, key: 'committed_transcript'
      member -> { ::Fern::Types::DubbingTranslation }, key: 'translation'
      member -> { ::Fern::Types::DubbingAudio }, key: 'audio'
      member -> { ::Fern::Types::DubbingErrorPayload }, key: 'error'
      member -> { ::Fern::Types::DubbingAuthError }, key: 'auth_error'
      member -> { ::Fern::Types::DubbingRateLimitedError }, key: 'rate_limited'
      member -> { ::Fern::Types::DubbingQueueOverflowError }, key: 'queue_overflow'
      member -> { ::Fern::Types::DubbingInvalidRequestError }, key: 'invalid_request'
      member -> { ::Fern::Types::DubbingInputError }, key: 'input_error'
      member -> { ::Fern::Types::DubbingTranscriberError }, key: 'transcriber_error'
      member -> { ::Fern::Types::DubbingTranslationError }, key: 'translation_error'
      member -> { ::Fern::Types::DubbingAudioOutputError }, key: 'audio_output_error'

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
