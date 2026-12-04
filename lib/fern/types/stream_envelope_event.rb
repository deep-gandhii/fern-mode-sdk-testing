# frozen_string_literal: true

module Fern
  module Types
    module StreamEnvelopeEvent
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::AgentChatResponsePartClientEvent }, key: 'agent_chat_response_part'
      member -> { ::Fern::Types::AgentReasoningResponsePartClientEvent }, key: 'agent_reasoning_response_part'
      member -> { ::Fern::Types::AgentResponseClientEvent }, key: 'agent_response'
      member -> { ::Fern::Types::AgentResponseMetadataStreamedEvent }, key: 'agent_response_metadata'
      member -> { ::Fern::Types::AgentToolRequestStreamedEvent }, key: 'agent_tool_request'
      member -> { ::Fern::Types::AgentToolResponseStreamedEvent }, key: 'agent_tool_response'
      member -> { ::Fern::Types::AgentToolResponseFullPayloadStreamedEvent }, key: 'agent_tool_response_full_payload'
      member -> { ::Fern::Types::ClientToolCallEvent }, key: 'client_tool_call'
      member -> { ::Fern::Types::ContextUsageClientEvent }, key: 'context_usage'
      member -> { ::Fern::Types::McpToolCallClientEvent }, key: 'mcp_tool_call'
      member -> { ::Fern::Types::StreamEndedEvent }, key: 'stream_ended'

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
