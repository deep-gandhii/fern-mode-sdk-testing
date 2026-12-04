# frozen_string_literal: true

module Fern
  module Types
    class AudioEffectsCatalogResponseModel < ::Fern::Internal::Types::Model
      field :filter_presets, -> { ::Fern::Internal::Types::Array[::Fern::Types::AudioEffectsFilterPresetResponseModel] }, optional: false, nullable: false
      field :environments, -> { ::Fern::Internal::Types::Array[::Fern::Types::AudioEffectsEnvironmentResponseModel] }, optional: false, nullable: false
      field :background_noises, -> { ::Fern::Internal::Types::Array[::Fern::Types::AudioEffectsBackgroundNoiseResponseModel] }, optional: false, nullable: false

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
