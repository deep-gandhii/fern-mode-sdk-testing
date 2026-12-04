# frozen_string_literal: true

module Fern
  module Types
    class ExactParameterEvaluationStrategy < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ExactParameterEvaluationStrategyType }, optional: false, nullable: false
      # The exact string value that the parameter must match.
      field :expected_value, -> { String }, optional: false, nullable: false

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
