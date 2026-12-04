# frozen_string_literal: true

module Fern
  module Types
    class ConversationConfigClientOverrideConfigOutput < ::Fern::Internal::Types::Model
      field :asr, -> { ::Fern::Types::AsrConversationalConfigOverrideConfig }, optional: true, nullable: false
      field :turn, -> { ::Fern::Types::TurnConfigOverrideConfig }, optional: true, nullable: false
      field :tts, -> { ::Fern::Types::TtsConversationalConfigOverrideConfig }, optional: true, nullable: false
      field :conversation, -> { ::Fern::Types::ConversationConfigOverrideConfig }, optional: true, nullable: false
      field :agent, -> { ::Fern::Types::AgentConfigOverrideConfig }, optional: true, nullable: false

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
