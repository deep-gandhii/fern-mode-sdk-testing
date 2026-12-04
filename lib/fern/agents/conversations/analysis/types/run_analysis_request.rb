# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Analysis
        module Types
          class RunAnalysisRequest < ::Fern::Internal::Types::Model
            # ID of the conversation
            field :conversation_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
