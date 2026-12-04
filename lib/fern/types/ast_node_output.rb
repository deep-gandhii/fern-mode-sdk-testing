# frozen_string_literal: true

module Fern
  module Types
    module AstNodeOutput
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::AstAdditionOperatorNodeOutput }, key: 'add_operator'
      member -> { ::Fern::Types::AstAndOperatorNodeOutput }, key: 'and_operator'
      member -> { ::Fern::Types::AstBooleanNodeOutput }, key: 'boolean_literal'
      member -> { ::Fern::Types::AstConditionalOperatorNodeOutput }, key: 'conditional_operator'
      member -> { ::Fern::Types::AstDivisionOperatorNodeOutput }, key: 'div_operator'
      member -> { ::Fern::Types::AstDynamicVariableNodeOutput }, key: 'dynamic_variable'
      member -> { ::Fern::Types::AstEqualsOperatorNodeOutput }, key: 'eq_operator'
      member -> { ::Fern::Types::AstGreaterThanOperatorNodeOutput }, key: 'gt_operator'
      member -> { ::Fern::Types::AstGreaterThanOrEqualsOperatorNodeOutput }, key: 'gte_operator'
      member -> { ::Fern::Types::AstllmNodeOutput }, key: 'llm'
      member -> { ::Fern::Types::AstLessThanOperatorNodeOutput }, key: 'lt_operator'
      member -> { ::Fern::Types::AstLessThanOrEqualsOperatorNodeOutput }, key: 'lte_operator'
      member -> { ::Fern::Types::AstMultiplicationOperatorNodeOutput }, key: 'mul_operator'
      member -> { ::Fern::Types::AstNotEqualsOperatorNodeOutput }, key: 'neq_operator'
      member -> { ::Fern::Types::AstNullNodeOutput }, key: 'null_literal'
      member -> { ::Fern::Types::AstNumberNodeOutput }, key: 'number_literal'
      member -> { ::Fern::Types::AstOrOperatorNodeOutput }, key: 'or_operator'
      member -> { ::Fern::Types::AstStringNodeOutput }, key: 'string_literal'
      member -> { ::Fern::Types::AstSubtractionOperatorNodeOutput }, key: 'sub_operator'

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
