# frozen_string_literal: true

module Fern
  module Types
    class SectionSource < ::Fern::Internal::Types::Model
      # The ID of the song to source the section from. You can find the song ID in the response headers when you generate a song.
      field :song_id, -> { String }, optional: false, nullable: false
      field :range, -> { ::Fern::Types::TimeRange }, optional: false, nullable: false
      # The ranges to exclude from the 'range'.
      field :negative_ranges, -> { ::Fern::Internal::Types::Array[::Fern::Types::TimeRange] }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(song_id, 'song_id', min_length: 1, max_length: 100)
        ::Fern::Validator.validate_array!(negative_ranges, 'negative_ranges', max_items: 10)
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
