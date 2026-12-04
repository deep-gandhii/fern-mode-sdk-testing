# frozen_string_literal: true

module Fern
  module Types
    class DubbingResource < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :version, -> { Integer }, optional: false, nullable: false
      field :source_language, -> { String }, optional: false, nullable: false
      field :target_languages, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :input, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: false
      field :background, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: false
      field :foreground, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: false
      field :speaker_tracks, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::SpeakerTrack] }, optional: false, nullable: false
      field :speaker_segments, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::SpeakerSegment] }, optional: false, nullable: false
      field :renders, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::Render] }, optional: false, nullable: false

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
