# frozen_string_literal: true

module Fern
  module Dubbing
    module Project
      module Transcript
        module Types
          class UpdateSegmentTranscriptRequest < ::Fern::Internal::Types::Model
            # Identifier of the dubbing project.
            field :project_id, -> { String }, optional: false, nullable: false

            # Identifier of the segment to edit.
            field :segment_id, -> { String }, optional: false, nullable: false

            field :body, -> { ::Fern::Types::DubbingSegmentUpdateRequest }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
