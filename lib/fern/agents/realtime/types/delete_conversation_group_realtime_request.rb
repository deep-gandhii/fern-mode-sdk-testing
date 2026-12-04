# frozen_string_literal: true

module Fern
  module Agents
    module Realtime
      module Types
        class DeleteConversationGroupRealtimeRequest < ::Fern::Internal::Types::Model
          # The id of a realtime conversation group.
          field :conversation_group_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
