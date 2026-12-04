# frozen_string_literal: true

module Fern
  module Types
    # The result of a bulk source edit: the updated segments and the new revision.
    class DubbingBulkSourceSegmentUpdateResponse < ::Fern::Internal::Types::Model
      # The edited segments in their updated state.
      field :segments, -> { ::Fern::Internal::Types::Array[::Fern::Types::DubbingTranscriptSegment] }, optional: false, nullable: false
      # The project's source-transcript revision after the edits.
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
