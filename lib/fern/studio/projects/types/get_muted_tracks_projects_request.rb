# frozen_string_literal: true

module Fern
  module Studio
    module Projects
      module Types
        class GetMutedTracksProjectsRequest < ::Fern::Internal::Types::Model
          # The ID of the Studio project.
          field :project_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
