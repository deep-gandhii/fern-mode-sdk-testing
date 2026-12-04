# frozen_string_literal: true

module Fern
  module Types
    class AgentConfigOverrideConfig < ::Fern::Internal::Types::Model
      # Whether to allow overriding the first_message field.
      field :first_message, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether to allow overriding the language field.
      field :language, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether to allow overriding the max_conversation_duration_message field.
      field :max_conversation_duration_message, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :prompt, -> { ::Fern::Types::PromptAgentAPIModelOverrideConfig }, optional: true, nullable: false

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
