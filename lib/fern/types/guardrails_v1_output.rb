# frozen_string_literal: true

module Fern
  module Types
    class GuardrailsV1Output < ::Fern::Internal::Types::Model
      field :version, -> { ::Fern::Types::GuardrailsV1OutputVersion }, optional: true, nullable: false
      field :focus, -> { ::Fern::Types::FocusGuardrail }, optional: true, nullable: false
      field :prompt_injection, -> { ::Fern::Types::PromptInjectionGuardrail }, optional: true, nullable: false
      field :content, -> { ::Fern::Types::ContentGuardrailOutput }, optional: true, nullable: false
      # Container for custom guardrails, matching ModerationGuardrail pattern
      field :custom, -> { ::Fern::Types::CustomGuardrailOutput }, optional: true, nullable: false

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
