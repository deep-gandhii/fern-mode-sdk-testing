# frozen_string_literal: true

module Fern
  module TextToSpeech
    # A WebSocket connection to the `text_to_speech` channel (`/v1/text-to-speech/{voice_id}/stream-input`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class TextToSpeechSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::FinalOutput, { 'is_final' => true }, []],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveMessage].freeze

      # Sends a `sendMessage` message.
      #
      # @param message [::Fern::Types::SendMessage]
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
