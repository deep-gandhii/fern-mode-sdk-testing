# frozen_string_literal: true

module Fern
  module SpeechToText
    # A WebSocket connection to the `speech_to_text` channel (`/v1/speech-to-text/realtime`).
    #
    # Received messages queue for `#recv` and `#each` until `#start_listening` hands them to the
    # handlers registered with `#on`.
    class SpeechToTextSocket
      include ::Fern::Internal::WebSocket::Channel

      RECEIVE_TYPES = [
        [::Fern::Types::DiarizedTranscript, { 'message_type' => 'diarized_transcript' }, %w[segment_index text words]],
        [::Fern::Types::SessionStarted, { 'message_type' => 'session_started' }, %w[session_id config]],
        [::Fern::Types::SpeakersMerged, { 'message_type' => 'speakers_merged' }, %w[from_speaker_id to_speaker_id]],
        [::Fern::Types::RedactedTranscript, { 'message_type' => 'redacted_transcript' }, %w[text redacted_text]],
        [::Fern::Types::KeytermsUpdateRejected, { 'message_type' => 'keyterms_update_rejected' }, %w[reason detail]],
        [::Fern::Types::PartialTranscript, { 'message_type' => 'partial_transcript' }, ['text']],
        [::Fern::Types::CommittedTranscript, { 'message_type' => 'committed_transcript' }, ['text']],
        [::Fern::Types::SpeakerNames, { 'message_type' => 'speaker_names' }, ['speaker_names']],
        [::Fern::Types::CommittedTranscriptWithTimestamps, { 'message_type' => 'committed_transcript_with_timestamps' }, ['text']],
        [::Fern::Types::CommittedTranscriptEntities, { 'message_type' => 'committed_transcript_entities' }, ['text']],
        [::Fern::Types::ScribeWarning, { 'message_type' => 'warning' }, ['warning']],
        [::Fern::Types::KeytermsUpdated, { 'message_type' => 'keyterms_updated' }, ['keyterm_count']],
        [::Fern::Types::ScribeError, { 'message_type' => 'error' }, ['error']],
        [::Fern::Types::ScribeAuthError, { 'message_type' => 'auth_error' }, ['error']],
        [::Fern::Types::ScribeQuotaExceededError, { 'message_type' => 'quota_exceeded' }, ['error']],
        [::Fern::Types::ScribeThrottledError, { 'message_type' => 'commit_throttled' }, ['error']],
        [::Fern::Types::ScribeUnacceptedTermsError, { 'message_type' => 'unaccepted_terms' }, ['error']],
        [::Fern::Types::ScribeRateLimitedError, { 'message_type' => 'rate_limited' }, ['error']],
        [::Fern::Types::ScribeQueueOverflowError, { 'message_type' => 'queue_overflow' }, ['error']],
        [::Fern::Types::ScribeResourceExhaustedError, { 'message_type' => 'resource_exhausted' }, ['error']],
        [::Fern::Types::ScribeSessionTimeLimitExceededError, { 'message_type' => 'session_time_limit_exceeded' }, ['error']],
        [::Fern::Types::ScribeInputError, { 'message_type' => 'input_error' }, ['error']],
        [::Fern::Types::ScribeInvalidRequestError, { 'message_type' => 'invalid_request' }, ['error']],
        [::Fern::Types::ScribeChunkSizeExceededError, { 'message_type' => 'chunk_size_exceeded' }, ['error']],
        [::Fern::Types::ScribeInsufficientAudioActivityError, { 'message_type' => 'insufficient_audio_activity' }, ['error']],
        [::Fern::Types::ScribeTranscriberError, { 'message_type' => 'transcriber_error' }, ['error']],
      ].freeze

      UNION_TYPES = [::Fern::Types::ReceiveTranscription].freeze

      # Sends a `sendAudioChunk` message.
      #
      # @param message [::Fern::Types::SendAudioChunk]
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
