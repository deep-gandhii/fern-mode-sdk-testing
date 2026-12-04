# frozen_string_literal: true

module Fern
  module Types
    class ConvAiWebhooks < ::Fern::Internal::Types::Model
      field :post_call_webhook_id, -> { String }, optional: true, nullable: true
      # List of event types to send via webhook. Options: transcript, audio, call_initiation_failure, answering_machine_detection, unredacted_transcript, unredacted_audio.
      field :events, -> { ::Fern::Internal::Types::Array[::Fern::Types::WebhookEventType] }, optional: true, nullable: false
      field :transcript_format, -> { ::Fern::Types::WebhookTranscriptFormat }, optional: true, nullable: false
      # When true, JSON post-call transcription webhooks omit the turn-by-turn transcript. Analysis, metadata, and other conversation fields are still sent. Ignored for OpenTelemetry transcript format.
      field :exclude_transcript, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # DEPRECATED: Use 'events' field instead. Whether to send audio data with post-call webhooks for ConvAI conversations
      field :send_audio, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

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
