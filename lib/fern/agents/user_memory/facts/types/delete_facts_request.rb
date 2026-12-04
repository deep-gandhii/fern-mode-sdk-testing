# frozen_string_literal: true

module Fern
  module Agents
    module UserMemory
      module Facts
        module Types
          class DeleteFactsRequest < ::Fern::Internal::Types::Model
            # The id of an agent.
            field :agent_id, -> { String }, optional: false, nullable: false

            # ID of the fact, as listed by Export User Memory.
            field :fact_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
