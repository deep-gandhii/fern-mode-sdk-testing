# frozen_string_literal: true

module Fern
  module Types
    module ContentGuardrailOutputTriggerAction
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::EndCallTriggerAction }, key: 'end_call'
      member -> { ::Fern::Types::RetryTriggerAction }, key: 'retry'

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
