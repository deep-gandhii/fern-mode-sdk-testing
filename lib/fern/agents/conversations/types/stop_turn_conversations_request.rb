# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Types
        class StopTurnConversationsRequest < ::Fern::Internal::Types::Model
          # The Conversation ID
          field :conversation_id, -> { String }, optional: false, nullable: false

          field :body, -> { ::Fern::Types::StopConversationTurnRequest }, optional: true, nullable: false
        end
      end
    end
  end
end
