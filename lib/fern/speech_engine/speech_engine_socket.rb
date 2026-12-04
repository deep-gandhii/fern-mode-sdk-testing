# frozen_string_literal: true

module Fern
  module SpeechEngine
    # A WebSocket connection to the `speech_engine` channel (`/speech-engine/upstream`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class SpeechEngineSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::UserTranscript, { 'type' => 'user_transcript' }, %w[event_id user_transcript]],
        [::Fern::Types::Init, { 'type' => 'init' }, ['conversation_id']],
        [::Fern::Types::SpeechEngineError, { 'type' => 'error' }, ['message']],
        [::Fern::Types::Ping, { 'type' => 'ping' }, []],
        [::Fern::Types::Close, { 'type' => 'close' }, []],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveUpstreamMessage].freeze

      # Sends a `sendUpstreamMessage` message.
      #
      # @param message [::Fern::Types::SendUpstreamMessage]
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
