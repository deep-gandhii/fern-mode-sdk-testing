# frozen_string_literal: true

module Fern
  module Types
    module SubscribeEvent
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::ConversationInitiationMetadata }
      member -> { ::Fern::Types::AgentResponseComplete }
      member -> { ::Fern::Types::ContextUsage }
      member -> { ::Fern::Types::AgentSpeaker }
      member -> { ::Fern::Types::McpToolCall }
      member -> { ::Fern::Types::ClientError }
      member -> { ::Fern::Types::GuardrailTriggered }
      member -> { ::Fern::Types::ConversationUserTranscript }
      member -> { ::Fern::Types::ConversationAgentResponse }
      member -> { ::Fern::Types::QueueStatus }
      member -> { ::Fern::Types::AgentResponseCorrection }
      member -> { ::Fern::Types::AgentResponseMetadata }
      member -> { ::Fern::Types::AudioResponse }
      member -> { ::Fern::Types::Interruption }
      member -> { ::Fern::Types::VadScore }
      member -> { ::Fern::Types::AgentChatResponsePart }
      member -> { ::Fern::Types::ClientToolCall }
      member -> { ::Fern::Types::AgentToolResponse }
      member -> { ::Fern::Types::AgentToolResponseFullPayload }
      member -> { ::Fern::Types::AgentToolRequest }
      member -> { ::Fern::Types::ConversationPing }
      member -> { ::Fern::Types::McpConnectionStatus }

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
