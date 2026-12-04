# frozen_string_literal: true

module Fern
  module Workspace
    module Groups
      module Types
        class SearchGroupsRequest < ::Fern::Internal::Types::Model
          # Name of the target group.
          field :name, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
