# frozen_string_literal: true

module Fern
  module Dubbing
    module Project
      module Types
        class GetProjectRequest < ::Fern::Internal::Types::Model
          # Identifier of the dubbing project to fetch.
          field :project_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
