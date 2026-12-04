# frozen_string_literal: true

module Fern
  module Types
    module WorkflowEdgeModelOutputBackwardCondition
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::WorkflowExpressionConditionModelOutput }, key: 'expression'
      member -> { ::Fern::Types::WorkflowLlmConditionModelOutput }, key: 'llm'
      member -> { ::Fern::Types::WorkflowResultConditionModelOutput }, key: 'result'
      member -> { ::Fern::Types::WorkflowUnconditionalModelOutput }, key: 'unconditional'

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
