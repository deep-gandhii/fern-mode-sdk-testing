# frozen_string_literal: true

module Fern
  module Agents
    module BatchCalls
      module Types
        class ListBatchCallsRequest < ::Fern::Internal::Types::Model
          field :limit, -> { Integer }, optional: true, nullable: true

          field :last_doc, -> { String }, optional: true, nullable: true

          # Filter batch calls to a single agent.
          field :agent_id, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
