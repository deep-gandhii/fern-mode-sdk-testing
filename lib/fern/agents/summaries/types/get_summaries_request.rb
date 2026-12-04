# frozen_string_literal: true

module Fern
  module Agents
    module Summaries
      module Types
        class GetSummariesRequest < ::Fern::Internal::Types::Model
          # List of agent IDs to fetch summaries for
          field :agent_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
        end
      end
    end
  end
end
