# frozen_string_literal: true

module Fern
  module Types
    class GuardrailTriggered < ::Fern::Internal::Types::Model
      field :guardrail_triggered_event, -> { ::Fern::Types::GuardrailTriggeredGuardrailTriggeredEvent }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::GuardrailTriggeredType }, optional: true, nullable: false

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
