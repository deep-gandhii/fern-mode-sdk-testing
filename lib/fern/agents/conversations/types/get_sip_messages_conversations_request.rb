# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Types
        class GetSipMessagesConversationsRequest < ::Fern::Internal::Types::Model
          # The id of the conversation you're taking the action on.
          field :conversation_id, -> { String }, optional: false, nullable: false

          field :page_size, -> { Integer }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
