# frozen_string_literal: true

module Fern
  module Dubbing
    # A WebSocket connection to the `dubbing` channel (`/v1/dubbing/live`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class DubbingSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::DubbingCommittedTranscript, { 'message_type' => 'committed_transcript' }, %w[text segment_id start_s end_s speaker_id]],
        [::Fern::Types::DubbingTranslation, { 'message_type' => 'translation' }, %w[text segment_id start_s end_s speaker_id]],
        [::Fern::Types::DubbingAudio, { 'message_type' => 'audio' }, %w[data sample_rate]],
        [::Fern::Types::DubbingSessionStarted, { 'message_type' => 'session_started' }, ['session_id']],
        [::Fern::Types::DubbingStatus, { 'message_type' => 'status' }, ['status']],
        [::Fern::Types::DubbingPartialTranscript, { 'message_type' => 'partial_transcript' }, ['text']],
        [::Fern::Types::DubbingErrorPayload, { 'message_type' => 'error' }, ['error']],
        [::Fern::Types::DubbingAuthError, { 'message_type' => 'auth_error' }, ['error']],
        [::Fern::Types::DubbingRateLimitedError, { 'message_type' => 'rate_limited' }, ['error']],
        [::Fern::Types::DubbingQueueOverflowError, { 'message_type' => 'queue_overflow' }, ['error']],
        [::Fern::Types::DubbingInvalidRequestError, { 'message_type' => 'invalid_request' }, ['error']],
        [::Fern::Types::DubbingInputError, { 'message_type' => 'input_error' }, ['error']],
        [::Fern::Types::DubbingTranscriberError, { 'message_type' => 'transcriber_error' }, ['error']],
        [::Fern::Types::DubbingTranslationError, { 'message_type' => 'translation_error' }, ['error']],
        [::Fern::Types::DubbingAudioOutputError, { 'message_type' => 'audio_output_error' }, ['error']],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveDubbingStreamMessage].freeze

      # Sends a `sendDubbingStreamMessage` message.
      #
      # @param message [::Fern::Types::SendDubbingStreamMessage]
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
