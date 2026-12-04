# frozen_string_literal: true

module Fern
  module Types
    class SrtExportOptions < ::Fern::Internal::Types::Model
      field :max_characters_per_line, -> { Integer }, optional: true, nullable: true
      field :include_speakers, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :include_timestamps, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :format, -> { ::Fern::Types::SrtExportOptionsFormat }, optional: false, nullable: false
      field :segment_on_silence_longer_than_s, -> { Float }, optional: true, nullable: true
      field :max_segment_duration_s, -> { Float }, optional: true, nullable: true
      field :max_segment_chars, -> { Integer }, optional: true, nullable: true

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
