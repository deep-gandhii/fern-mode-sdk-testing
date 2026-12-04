# frozen_string_literal: true

module Fern
  module Types
    class SpeakerSegment < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :start_time, -> { Float }, optional: false, nullable: false
      field :end_time, -> { Float }, optional: false, nullable: false
      field :text, -> { String }, optional: false, nullable: false
      field :subtitles, -> { ::Fern::Internal::Types::Array[::Fern::Types::SegmentSubtitleFrame] }, optional: false, nullable: false
      field :dubs, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::DubbedSegment] }, optional: false, nullable: false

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
