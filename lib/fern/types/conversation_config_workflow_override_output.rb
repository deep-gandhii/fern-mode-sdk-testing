# frozen_string_literal: true

module Fern
  module Types
    class ConversationConfigWorkflowOverrideOutput < ::Fern::Internal::Types::Model
      # If enabled audio will not be processed and only text will be used, use to avoid audio pricing.
      field :text_only, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      # The maximum duration of a conversation in seconds
      field :max_duration_seconds, -> { Integer }, optional: true, nullable: true
      # The events that will be sent to the client
      field :client_events, -> { ::Fern::Internal::Types::Array[::Fern::Types::ClientEvent] }, optional: true, nullable: true
      # Configuration for file input (image/PDF uploads) during conversations.
      field :file_input, -> { ::Fern::Types::FileInputConfigWorkflowOverride }, optional: true, nullable: false
      # Enable real-time monitoring of conversations via WebSocket
      field :monitoring_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      # The events that will be sent to monitoring connections.
      field :monitoring_events, -> { ::Fern::Internal::Types::Array[::Fern::Types::ClientEvent] }, optional: true, nullable: true
      # Configure DTMF (keypad) input collection during phone calls
      field :dtmf_input_settings, -> { ::Fern::Types::DtmfInputConfig }, optional: true, nullable: false
      # Configuration for background sound during conversations.
      field :background_sound, -> { ::Fern::Types::BackgroundSoundConfigWorkflowOverride }, optional: true, nullable: false
      # When enabled and knowledge base content is present, the LLM is instructed to report which sources it used.
      field :source_attribution, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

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
