# frozen_string_literal: true

module Fern
  module Types
    class CommittedTranscript < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::CommittedTranscriptMessageType }, optional: true, nullable: false
      field :text, -> { String }, optional: false, nullable: false
      # Zero-based commit index when diarize is enabled. Matches the segment_index in the corresponding diarized_transcript.
      field :segment_index, -> { Integer }, optional: true, nullable: true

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
