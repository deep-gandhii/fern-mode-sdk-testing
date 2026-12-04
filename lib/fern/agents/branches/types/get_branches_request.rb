# frozen_string_literal: true

module Fern
  module Agents
    module Branches
      module Types
        class GetBranchesRequest < ::Fern::Internal::Types::Model
          # The id of an agent. This is returned on agent creation.
          field :agent_id, -> { String }, optional: false, nullable: false

          # Unique identifier for the branch.
          field :branch_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
