# frozen_string_literal: true

module Fern
  module Types
    class ConversationInitiationClientDataConversationConfigOverride < ::Fern::Internal::Types::Model
      # Configuration for conversational transcription
      field :asr, -> { ::Fern::Types::ConversationInitiationClientDataConversationConfigOverrideAsr }, optional: true, nullable: false
      # Configuration for turn detection
      field :turn, -> { ::Fern::Types::ConversationInitiationClientDataConversationConfigOverrideTurn }, optional: true, nullable: false
      # Configuration for conversational text to speech
      field :tts, -> { ::Fern::Types::ConversationInitiationClientDataConversationConfigOverrideTts }, optional: true, nullable: false
      # Configuration for conversational events
      field :conversation, -> { ::Fern::Types::ConversationInitiationClientDataConversationConfigOverrideConversation }, optional: true, nullable: false
      # Agent specific configuration
      field :agent, -> { ::Fern::Types::ConversationInitiationClientDataConversationConfigOverrideAgent }, optional: true, nullable: false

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
