# frozen_string_literal: true

module Fern
  module Types
    class DubbedSegment < ::Fern::Internal::Types::Model
      field :start_time, -> { Float }, optional: false, nullable: false
      field :end_time, -> { Float }, optional: false, nullable: false
      field :text, -> { String }, optional: false, nullable: true
      field :subtitles, -> { ::Fern::Internal::Types::Array[::Fern::Types::SegmentSubtitleFrame] }, optional: false, nullable: false
      field :audio_stale, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :media_ref, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: true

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
