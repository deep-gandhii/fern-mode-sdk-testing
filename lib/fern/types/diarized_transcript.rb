# frozen_string_literal: true

module Fern
  module Types
    # With diarize, a committed transcript's words with their final speakers, sent after
    # its committed_transcript (which never waits for them), in commit order.
    class DiarizedTranscript < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::DiarizedTranscriptMessageType }, optional: true, nullable: false
      # The segment_index of the committed_transcript the words are of.
      field :segment_index, -> { Integer }, optional: false, nullable: false
      # The committed transcript text the words are of.
      field :text, -> { String }, optional: false, nullable: false
      # The words, as in batch diarization, each with its speaker_id, null where the speaker could not be identified.
      field :words, -> { ::Fern::Internal::Types::Array[::Fern::Types::DiarizedTranscriptWordsItem] }, optional: false, nullable: false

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
