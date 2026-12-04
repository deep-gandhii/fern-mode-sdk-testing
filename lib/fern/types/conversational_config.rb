# frozen_string_literal: true

module Fern
  module Types
    class ConversationalConfig < ::Fern::Internal::Types::Model
      field :asr, -> { ::Fern::Types::AsrConversationalConfig }, optional: true, nullable: false
      field :turn, -> { ::Fern::Types::TurnConfig }, optional: true, nullable: false
      field :tts, -> { ::Fern::Types::TtsConversationalConfigInput }, optional: true, nullable: false
      field :conversation, -> { ::Fern::Types::ConversationConfigInput }, optional: true, nullable: false
      # Language presets for conversations
      field :language_presets, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::LanguagePresetInput] }, optional: true, nullable: false
      field :vad, -> { ::Fern::Types::VadConfig }, optional: true, nullable: false
      field :agent, -> { ::Fern::Types::AgentConfig }, optional: true, nullable: false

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
