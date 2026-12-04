# frozen_string_literal: true

module Fern
  module Types
    # The result of a source-segment add or edit: the segment and the new revision.
    class DubbingSourceSegmentUpdateResponse < ::Fern::Internal::Types::Model
      # One segment of a source transcript.
      field :segment, -> { ::Fern::Types::DubbingTranscriptSegment }, optional: false, nullable: false
      # The project's source-transcript revision after this edit.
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
