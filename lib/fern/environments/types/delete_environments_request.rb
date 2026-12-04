# frozen_string_literal: true

module Fern
  module Environments
    module Types
      class DeleteEnvironmentsRequest < ::Fern::Internal::Types::Model
        # Name of the environment to delete, e.g. 'staging'.
        field :environment, -> { String }, optional: false, nullable: false
      end
    end
  end
end
