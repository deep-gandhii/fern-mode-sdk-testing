# frozen_string_literal: true

module Fern
  module Dubbing
    module Types
      class DeleteDubbingRequest < ::Fern::Internal::Types::Model
        # ID of the dubbing project.
        field :dubbing_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
