# frozen_string_literal: true

module Fern
  module Types
    class AsrConversationalConfigWorkflowOverride < ::Fern::Internal::Types::Model
      # The quality of the transcription
      field :quality, -> { ::Fern::Types::AsrQuality }, optional: true, nullable: false
      # The provider of the transcription service
      field :provider, -> { ::Fern::Types::AsrProvider }, optional: true, nullable: false
      # The format of the audio to be transcribed
      field :user_input_audio_format, -> { ::Fern::Types::AsrInputFormat }, optional: true, nullable: false
      # Keywords to boost prediction probability for
      field :keywords, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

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
