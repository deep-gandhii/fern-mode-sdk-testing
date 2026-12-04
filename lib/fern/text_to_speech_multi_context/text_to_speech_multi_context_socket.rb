# frozen_string_literal: true

module Fern
  module TextToSpeechMultiContext
    # A WebSocket connection to the `text_to_speech_multi_context` channel (`/v1/text-to-speech/{voice_id}/multi-stream-input`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class TextToSpeechMultiContextSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::FinalOutputMulti, { 'is_final' => true }, ['context_id']],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveMessageMulti].freeze

      # Sends a `sendMessageMulti` message.
      #
      # @param message [::Fern::Types::SendMessageMulti]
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
