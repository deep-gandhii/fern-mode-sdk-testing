# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Audio
        module Types
          class GetAudioRequest < ::Fern::Internal::Types::Model
            # The id of the conversation you're taking the action on.
            field :conversation_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
