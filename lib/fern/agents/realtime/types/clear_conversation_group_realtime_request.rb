# frozen_string_literal: true

module Fern
  module Agents
    module Realtime
      module Types
        class ClearConversationGroupRealtimeRequest < ::Fern::Internal::Types::Model
          # The id of a realtime conversation.
          field :conversation_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
