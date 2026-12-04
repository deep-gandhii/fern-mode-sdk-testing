# frozen_string_literal: true

module Fern
  module Types
    class SpeakerSeparationResponseModel < ::Fern::Internal::Types::Model
      # The ID of the voice.
      field :voice_id, -> { String }, optional: false, nullable: false
      # The ID of the sample.
      field :sample_id, -> { String }, optional: false, nullable: false
      # The status of the speaker separation.
      field :status, -> { ::Fern::Types::SpeakerSeparationResponseModelStatus }, optional: false, nullable: false
      # The speakers of the sample.
      field :speakers, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::SpeakerResponseModel] }, optional: true, nullable: true
      # The IDs of the selected speakers.
      field :selected_speaker_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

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
