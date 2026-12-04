# frozen_string_literal: true

module Fern
  module Types
    module AstNodeInput
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::AstAdditionOperatorNodeInput }, key: 'add_operator'
      member -> { ::Fern::Types::AstAndOperatorNodeInput }, key: 'and_operator'
      member -> { ::Fern::Types::AstBooleanNodeInput }, key: 'boolean_literal'
      member -> { ::Fern::Types::AstConditionalOperatorNodeInput }, key: 'conditional_operator'
      member -> { ::Fern::Types::AstDivisionOperatorNodeInput }, key: 'div_operator'
      member -> { ::Fern::Types::AstDynamicVariableNodeInput }, key: 'dynamic_variable'
      member -> { ::Fern::Types::AstEqualsOperatorNodeInput }, key: 'eq_operator'
      member -> { ::Fern::Types::AstGreaterThanOperatorNodeInput }, key: 'gt_operator'
      member -> { ::Fern::Types::AstGreaterThanOrEqualsOperatorNodeInput }, key: 'gte_operator'
      member -> { ::Fern::Types::AstLessThanOperatorNodeInput }, key: 'lt_operator'
      member -> { ::Fern::Types::AstLessThanOrEqualsOperatorNodeInput }, key: 'lte_operator'
      member -> { ::Fern::Types::AstMultiplicationOperatorNodeInput }, key: 'mul_operator'
      member -> { ::Fern::Types::AstNotEqualsOperatorNodeInput }, key: 'neq_operator'
      member -> { ::Fern::Types::AstNullNodeInput }, key: 'null_literal'
      member -> { ::Fern::Types::AstNumberNodeInput }, key: 'number_literal'
      member -> { ::Fern::Types::AstOrOperatorNodeInput }, key: 'or_operator'
      member -> { ::Fern::Types::AstStringNodeInput }, key: 'string_literal'
      member -> { ::Fern::Types::AstSubtractionOperatorNodeInput }, key: 'sub_operator'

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
