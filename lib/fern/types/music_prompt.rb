# frozen_string_literal: true

module Fern
  module Types
    # Composition plan for the `music_v1` model. Using this field with any other model will result in an error.
    class MusicPrompt < ::Fern::Internal::Types::Model
      # The styles and musical directions that should be present in the entire song. Use English language for best result.
      field :positive_global_styles, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The styles and musical directions that should not be present in the entire song. Use English language for best result.
      field :negative_global_styles, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The sections of the song.
      field :sections, -> { ::Fern::Internal::Types::Array[::Fern::Types::SongSection] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(positive_global_styles, 'positive_global_styles', max_items: 50)
        ::Fern::Validator.validate_array!(negative_global_styles, 'negative_global_styles', max_items: 50)
        ::Fern::Validator.validate_array!(sections, 'sections', max_items: 30)
      end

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
