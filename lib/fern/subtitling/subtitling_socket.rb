# frozen_string_literal: true

module Fern
  module Subtitling
    # A WebSocket connection to the `subtitling` channel (`/v1/subtitling/realtime`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class SubtitlingSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::SubtitlingCommittedSubtitle, { 'message_type' => 'committed_subtitle' }, %w[cue_index lines start_ms end_ms]],
        [::Fern::Types::SubtitlingPartialSubtitle, { 'message_type' => 'partial_subtitle' }, %w[cue_index lines start_ms]],
        [::Fern::Types::SubtitlingSessionStarted, { 'message_type' => 'session_started' }, ['session_id']],
        [::Fern::Types::SubtitlingStatus, { 'message_type' => 'status' }, ['status']],
        [::Fern::Types::SubtitlingPartialTranscript, { 'message_type' => 'partial_transcript' }, ['text']],
        [::Fern::Types::SubtitlingFinalTranscript, { 'message_type' => 'final_transcript' }, ['text']],
        [::Fern::Types::SubtitlingError, { 'message_type' => 'error' }, ['error']],
        [::Fern::Types::SubtitlingAuthError, { 'message_type' => 'auth_error' }, ['error']],
        [::Fern::Types::SubtitlingRateLimitedError, { 'message_type' => 'rate_limited' }, ['error']],
        [::Fern::Types::SubtitlingQueueOverflowError, { 'message_type' => 'queue_overflow' }, ['error']],
        [::Fern::Types::SubtitlingInputError, { 'message_type' => 'input_error' }, ['error']],
        [::Fern::Types::SubtitlingTranscriberError, { 'message_type' => 'transcriber_error' }, ['error']],
        [::Fern::Types::SubtitlingTranslationError, { 'message_type' => 'translation_error' }, ['error']],
        [::Fern::Types::SubtitlingQuotaExceededError, { 'message_type' => 'quota_exceeded' }, ['error']],
        [::Fern::Types::SubtitlingPaymentIssueError, { 'message_type' => 'payment_issue' }, ['error']],
        [::Fern::Types::SubtitlingUnacceptedTermsError, { 'message_type' => 'unaccepted_terms' }, ['error']],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveSubtitlingStreamMessage].freeze

      # Sends a `sendSubtitlingStreamMessage` message.
      #
      # @param message [::Fern::Types::SendSubtitlingStreamMessage]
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
