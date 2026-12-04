# frozen_string_literal: true

module Fern
  module Types
    class ConversationalConfigAPIModelWorkflowOverrideInput < ::Fern::Internal::Types::Model
      # Configuration for conversational transcription
      field :asr, -> { ::Fern::Types::AsrConversationalConfigWorkflowOverride }, optional: true, nullable: true
      # Configuration for turn detection
      field :turn, -> { ::Fern::Types::TurnConfigWorkflowOverride }, optional: true, nullable: true
      # Configuration for conversational text to speech
      field :tts, -> { ::Fern::Types::TtsConversationalConfigWorkflowOverrideInput }, optional: true, nullable: true
      # Configuration for conversational events
      field :conversation, -> { ::Fern::Types::ConversationConfigWorkflowOverrideInput }, optional: true, nullable: true
      # Language presets for conversations
      field :language_presets, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::LanguagePresetInput] }, optional: true, nullable: true
      # Configuration for voice activity detection
      field :vad, -> { ::Fern::Types::VadConfigWorkflowOverride }, optional: true, nullable: true
      # Agent specific configuration
      field :agent, -> { ::Fern::Types::AgentConfigAPIModelWorkflowOverrideInput }, optional: true, nullable: true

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
