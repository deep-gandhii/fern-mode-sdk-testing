# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Types
        class GetConversationsRequest < ::Fern::Internal::Types::Model
          # The id of the conversation you're taking the action on.
          field :conversation_id, -> { String }, optional: false, nullable: false

          # Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.
          field :format, -> { ::Fern::Agents::Conversations::Types::GetConversationsRequestFormat }, optional: true, nullable: true
        end
      end
    end
  end
end
