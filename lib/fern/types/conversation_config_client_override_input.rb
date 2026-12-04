# frozen_string_literal: true

module Fern
  module Types
    class ConversationConfigClientOverrideInput < ::Fern::Internal::Types::Model
      # Configuration for conversational transcription
      field :asr, -> { ::Fern::Types::AsrConversationalConfigOverride }, optional: true, nullable: true
      # Configuration for turn detection
      field :turn, -> { ::Fern::Types::TurnConfigOverride }, optional: true, nullable: true
      # Configuration for conversational text to speech
      field :tts, -> { ::Fern::Types::TtsConversationalConfigOverride }, optional: true, nullable: true
      # Configuration for conversational events
      field :conversation, -> { ::Fern::Types::ConversationConfigOverride }, optional: true, nullable: true
      # Agent specific configuration
      field :agent, -> { ::Fern::Types::AgentConfigOverrideInput }, optional: true, nullable: true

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
