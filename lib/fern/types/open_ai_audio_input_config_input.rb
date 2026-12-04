# frozen_string_literal: true

module Fern
  module Types
    class OpenAiAudioInputConfigInput < ::Fern::Internal::Types::Model
      field :format, -> { ::Fern::Types::OpenAiAudioInputFormat }, optional: true, nullable: false
      field :transcription, -> { ::Fern::Types::OpenAiAudioInputTranscription }, optional: true, nullable: true
      field :turn_detection, -> { ::Fern::Types::OpenAiTurnDetection }, optional: true, nullable: true
      # ``BURSTY`` clients stream ahead of wall time, so decisions use the audio clock.
      field :pacing, -> { ::Fern::Types::AudioInputPacing }, optional: true, nullable: false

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
