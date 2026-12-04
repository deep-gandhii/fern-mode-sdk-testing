# frozen_string_literal: true

module Fern
  module Types
    # With infer_speaker_names, the names inferred so far for diarized speakers, keyed
    # by speaker_id. Sent in full each time a speaker is named or a merge changes the
    # names.
    class SpeakerNames < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::SpeakerNamesMessageType }, optional: true, nullable: false
      field :speaker_names, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: false, nullable: false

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
