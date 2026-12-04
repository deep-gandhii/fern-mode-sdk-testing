# frozen_string_literal: true

module Fern
  module Agents
    module KnowledgeBase
      module Types
        class SizeKnowledgeBaseRequest < ::Fern::Internal::Types::Model
          field :agent_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
