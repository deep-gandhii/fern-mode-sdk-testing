# frozen_string_literal: true

module Fern
  module Types
    class AstAndOperatorNodeOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AstAndOperatorNodeOutputType }, optional: false, nullable: false
      # Child nodes of the logical operator.
      field :children, -> { ::Fern::Internal::Types::Array[::Fern::Types::AstNodeOutput] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(children, 'children', min_items: 2)
      end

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
