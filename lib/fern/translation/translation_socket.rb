# frozen_string_literal: true

module Fern
  module Translation
    # A WebSocket connection to the `translation` channel (`/v1/translation/realtime`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class TranslationSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::TranslateAudio, { 'message_type' => 'audio' }, %w[data sample_rate]],
        [::Fern::Types::TranslateSessionStarted, { 'message_type' => 'session_started' }, ['session_id']],
        [::Fern::Types::TranslateStatus, { 'message_type' => 'status' }, ['status']],
        [::Fern::Types::TranslatePartialTranscript, { 'message_type' => 'partial_transcript' }, ['text']],
        [::Fern::Types::TranslateFinalTranscript, { 'message_type' => 'final_transcript' }, ['text']],
        [::Fern::Types::TranslateTranslation, { 'message_type' => 'translation' }, ['text']],
        [::Fern::Types::TranslateError, { 'message_type' => 'error' }, ['error']],
        [::Fern::Types::TranslateAuthError, { 'message_type' => 'auth_error' }, ['error']],
        [::Fern::Types::TranslateRateLimitedError, { 'message_type' => 'rate_limited' }, ['error']],
        [::Fern::Types::TranslateQueueOverflowError, { 'message_type' => 'queue_overflow' }, ['error']],
        [::Fern::Types::TranslateInputError, { 'message_type' => 'input_error' }, ['error']],
        [::Fern::Types::TranslateTranscriberError, { 'message_type' => 'transcriber_error' }, ['error']],
        [::Fern::Types::TranslateTranslationError, { 'message_type' => 'translation_error' }, ['error']],
        [::Fern::Types::TranslateAudioOutputError, { 'message_type' => 'audio_output_error' }, ['error']],
        [::Fern::Types::TranslateQuotaExceededError, { 'message_type' => 'quota_exceeded' }, ['error']],
        [::Fern::Types::TranslatePaymentIssueError, { 'message_type' => 'payment_issue' }, ['error']],
        [::Fern::Types::TranslateUnacceptedTermsError, { 'message_type' => 'unaccepted_terms' }, ['error']],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveTranslateStreamMessage].freeze

      # Sends a `sendTranslateStreamMessage` message.
      #
      # @param message [::Fern::Types::SendTranslateStreamMessage]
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
