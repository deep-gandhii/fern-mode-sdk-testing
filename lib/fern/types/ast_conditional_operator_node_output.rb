# frozen_string_literal: true

module Fern
  module Types
    class AstConditionalOperatorNodeOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AstConditionalOperatorNodeOutputType }, optional: false, nullable: false
      field :condition, -> { ::Fern::Types::AstNodeOutput }, optional: false, nullable: false
      field :true_expression, -> { ::Fern::Types::AstNodeOutput }, optional: false, nullable: false, api_name: 'trueExpression'
      field :false_expression, -> { ::Fern::Types::AstNodeOutput }, optional: false, nullable: false, api_name: 'falseExpression'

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
