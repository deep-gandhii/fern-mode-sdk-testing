# frozen_string_literal: true

module Fern
  module Agents
    # A WebSocket connection to the `agents` channel (`/v1/convai/conversation`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class AgentsSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::ConversationInitiationMetadata, { 'type' => 'conversation_initiation_metadata' }, ['conversation_initiation_metadata_event']],
        [::Fern::Types::AgentResponseComplete, { 'type' => 'agent_response_complete' }, ['agent_response_complete_event']],
        [::Fern::Types::ContextUsage, { 'type' => 'context_usage' }, ['context_usage_event']],
        [::Fern::Types::AgentSpeaker, { 'type' => 'agent_speaker' }, ['agent_speaker_event']],
        [::Fern::Types::McpToolCall, { 'type' => 'mcp_tool_call' }, ['mcp_tool_call']],
        [::Fern::Types::ClientError, { 'type' => 'client_error' }, ['error_event']],
        [::Fern::Types::GuardrailTriggered, { 'type' => 'guardrail_triggered' }, ['guardrail_triggered_event']],
        [::Fern::Types::ConversationUserTranscript, { 'type' => 'user_transcript' }, ['user_transcription_event']],
        [::Fern::Types::ConversationAgentResponse, { 'type' => 'agent_response' }, ['agent_response_event']],
        [::Fern::Types::QueueStatus, { 'type' => 'queue_status' }, ['queue_status_event']],
        [::Fern::Types::AgentResponseCorrection, { 'type' => 'agent_response_correction' }, ['agent_response_correction_event']],
        [::Fern::Types::AgentResponseMetadata, { 'type' => 'agent_response_metadata' }, ['agent_response_metadata_event']],
        [::Fern::Types::AudioResponse, { 'type' => 'audio' }, ['audio_event']],
        [::Fern::Types::Interruption, { 'type' => 'interruption' }, ['interruption_event']],
        [::Fern::Types::VadScore, { 'type' => 'vad_score' }, ['vad_score_event']],
        [::Fern::Types::AgentChatResponsePart, { 'type' => 'agent_chat_response_part' }, ['text_response_part']],
        [::Fern::Types::ClientToolCall, { 'type' => 'client_tool_call' }, ['client_tool_call']],
        [::Fern::Types::AgentToolResponse, { 'type' => 'agent_tool_response' }, ['agent_tool_response']],
        [::Fern::Types::AgentToolResponseFullPayload, { 'type' => 'agent_tool_response_full_payload' }, ['agent_tool_response_full_payload']],
        [::Fern::Types::AgentToolRequest, { 'type' => 'agent_tool_request' }, ['agent_tool_request']],
        [::Fern::Types::ConversationPing, { 'type' => 'ping' }, ['ping_event']],
        [::Fern::Types::McpConnectionStatus, { 'type' => 'mcp_connection_status' }, ['mcp_connection_status']],
      ].freeze

      UNION_TYPES = [::Fern::Types::SubscribeEvent].freeze

      # Sends a `PublishEvent` message.
      #
      # @param message [::Fern::Types::PublishEvent]
      # @raise [::Fern::Errors::WebSocketError] The connection is not open.
      # @return [void]
      def send_publish(message)
        send_json(message)
      end

      private

      def decode(text)
        data = parse_json(text)
        return [:raw, text] if data.equal?(NOT_JSON)

        match_json(data, RECEIVE_TYPES, UNION_TYPES) || [:unknown, data]
      end
    end
  end
end
