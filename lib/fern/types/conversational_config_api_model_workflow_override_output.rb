# frozen_string_literal: true

module Fern
  module Types
    class ConversationalConfigAPIModelWorkflowOverrideOutput < ::Fern::Internal::Types::Model
      # Configuration for conversational transcription
      field :asr, -> { ::Fern::Types::AsrConversationalConfigWorkflowOverride }, optional: true, nullable: false
      # Configuration for turn detection
      field :turn, -> { ::Fern::Types::TurnConfigWorkflowOverride }, optional: true, nullable: false
      # Configuration for conversational text to speech
      field :tts, -> { ::Fern::Types::TtsConversationalConfigWorkflowOverrideOutput }, optional: true, nullable: true
      # Configuration for conversational events
      field :conversation, -> { ::Fern::Types::ConversationConfigWorkflowOverrideOutput }, optional: true, nullable: true
      # Language presets for conversations
      field :language_presets, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::LanguagePresetOutput] }, optional: true, nullable: true
      # Configuration for voice activity detection
      field :vad, -> { ::Fern::Types::VadConfigWorkflowOverride }, optional: true, nullable: false
      # Agent specific configuration
      field :agent, -> { ::Fern::Types::AgentConfigAPIModelWorkflowOverrideOutput }, optional: true, nullable: true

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
