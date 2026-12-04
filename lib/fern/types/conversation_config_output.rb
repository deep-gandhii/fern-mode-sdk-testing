# frozen_string_literal: true

module Fern
  module Types
    class ConversationConfigOutput < ::Fern::Internal::Types::Model
      # If enabled audio will not be processed and only text will be used, use to avoid audio pricing.
      field :text_only, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The maximum duration of a conversation in seconds
      field :max_duration_seconds, -> { Integer }, optional: true, nullable: false
      # How many seconds before the maximum duration the agent tells the user the conversation is about to end. Must be less than max_duration_seconds. Null disables the warning.
      field :max_duration_warning_seconds, -> { Integer }, optional: true, nullable: true
      # The events that will be sent to the client
      field :client_events, -> { ::Fern::Internal::Types::Array[::Fern::Types::ClientEvent] }, optional: true, nullable: false
      field :file_input, -> { ::Fern::Types::FileInputConfig }, optional: true, nullable: false
      # Enable real-time monitoring of conversations via WebSocket
      field :monitoring_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The events that will be sent to monitoring connections.
      field :monitoring_events, -> { ::Fern::Internal::Types::Array[::Fern::Types::ClientEvent] }, optional: true, nullable: false
      # Configure DTMF (keypad) input collection during phone calls
      field :dtmf_input_settings, -> { ::Fern::Types::DtmfInputConfig }, optional: true, nullable: false
      field :background_sound, -> { ::Fern::Types::BackgroundSoundConfig }, optional: true, nullable: false
      # When enabled and knowledge base content is present, the LLM is instructed to report which sources it used.
      field :source_attribution, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_integer!(max_duration_warning_seconds, 'max_duration_warning_seconds', min: 1)
      end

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
