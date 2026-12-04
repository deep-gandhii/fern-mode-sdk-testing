# frozen_string_literal: true

module Fern
  module Types
    module TriggeredGuardrailCommonModelGuardrailDetails
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::GuardrailLlmVerdict }
      member -> { ::Fern::Types::GuardrailClassifierVerdict }
      member -> { ::Fern::Types::GuardrailUnknownVerdict }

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
