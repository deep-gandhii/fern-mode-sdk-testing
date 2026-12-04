# frozen_string_literal: true

module Fern
  module Types
    module WorkflowEdgeModelInputBackwardCondition
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::WorkflowExpressionConditionModelInput }, key: 'expression'
      member -> { ::Fern::Types::WorkflowLlmConditionModelInput }, key: 'llm'
      member -> { ::Fern::Types::WorkflowResultConditionModelInput }, key: 'result'
      member -> { ::Fern::Types::WorkflowUnconditionalModelInput }, key: 'unconditional'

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
