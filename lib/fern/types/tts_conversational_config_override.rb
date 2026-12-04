# frozen_string_literal: true

module Fern
  module Types
    class TtsConversationalConfigOverride < ::Fern::Internal::Types::Model
      # The model to use for TTS
      field :model_id, -> { ::Fern::Types::TtsConversationalModel }, optional: true, nullable: true
      # The voice ID to use for TTS
      field :voice_id, -> { String }, optional: true, nullable: true
      # Additional supported voices for the agent
      field :supported_voices, -> { ::Fern::Internal::Types::Array[::Fern::Types::SupportedVoice] }, optional: true, nullable: true
      # The stability of generated speech
      field :stability, -> { Float }, optional: true, nullable: true
      # The speed of generated speech
      field :speed, -> { Float }, optional: true, nullable: true
      # The similarity boost for generated speech
      field :similarity_boost, -> { Float }, optional: true, nullable: true
      # The clone strength for generated speech
      field :clone_strength, -> { Float }, optional: true, nullable: true
      # The pronunciation dictionary locators
      field :pronunciation_dictionary_locators, -> { ::Fern::Internal::Types::Array[::Fern::Types::PydanticPronunciationDictionaryVersionLocator] }, optional: true, nullable: true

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
