# frozen_string_literal: true

module Fern
  module Types
    module PublishEvent
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::UserAudioChunk }
      member -> { ::Fern::Types::Feedback }
      member -> { ::Fern::Types::UserMessage }
      member -> { ::Fern::Types::UserActivity }
      member -> { ::Fern::Types::MultimodalMessage }
      member -> { ::Fern::Types::ConversationPong }
      member -> { ::Fern::Types::ClientToolResult }
      member -> { ::Fern::Types::McpToolApprovalResult }
      member -> { ::Fern::Types::ContextualUpdate }
      member -> { ::Fern::Types::ConversationInitiationClientData }

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
