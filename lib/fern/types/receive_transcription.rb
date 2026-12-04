# frozen_string_literal: true

module Fern
  module Types
    module ReceiveTranscription
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::SessionStarted }
      member -> { ::Fern::Types::PartialTranscript }
      member -> { ::Fern::Types::CommittedTranscript }
      member -> { ::Fern::Types::DiarizedTranscript }
      member -> { ::Fern::Types::SpeakersMerged }
      member -> { ::Fern::Types::SpeakerNames }
      member -> { ::Fern::Types::CommittedTranscriptWithTimestamps }
      member -> { ::Fern::Types::CommittedTranscriptEntities }
      member -> { ::Fern::Types::RedactedTranscript }
      member -> { ::Fern::Types::EditedTranscript }
      member -> { ::Fern::Types::ScribeWarning }
      member -> { ::Fern::Types::KeytermsUpdated }
      member -> { ::Fern::Types::KeytermsUpdateRejected }
      member -> { ::Fern::Types::ScribeError }
      member -> { ::Fern::Types::ScribeAuthError }
      member -> { ::Fern::Types::ScribeQuotaExceededError }
      member -> { ::Fern::Types::ScribeThrottledError }
      member -> { ::Fern::Types::ScribeUnacceptedTermsError }
      member -> { ::Fern::Types::ScribeRateLimitedError }
      member -> { ::Fern::Types::ScribeQueueOverflowError }
      member -> { ::Fern::Types::ScribeResourceExhaustedError }
      member -> { ::Fern::Types::ScribeSessionTimeLimitExceededError }
      member -> { ::Fern::Types::ScribeInputError }
      member -> { ::Fern::Types::ScribeInvalidRequestError }
      member -> { ::Fern::Types::ScribeChunkSizeExceededError }
      member -> { ::Fern::Types::ScribeInsufficientAudioActivityError }
      member -> { ::Fern::Types::ScribeTranscriberError }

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
