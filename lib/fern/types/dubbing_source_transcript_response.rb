# frozen_string_literal: true

module Fern
  module Types
    class DubbingSourceTranscriptResponse < ::Fern::Internal::Types::Model
      # BCP-47 language tag of the source transcript (null if unknown).
      field :language, -> { String }, optional: true, nullable: true
      # The source segments, in playback order.
      field :segments, -> { ::Fern::Internal::Types::Array[::Fern::Types::DubbingTranscriptSegment] }, optional: false, nullable: false
      # The project's source-transcript revision at read time.
      field :revision, -> { Integer }, optional: false, nullable: false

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
