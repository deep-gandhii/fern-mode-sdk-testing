# frozen_string_literal: true

module Fern
  module Types
    module UnitTestToolCallParameterEval
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::MatchAnythingParameterEvaluationStrategy }, key: 'anything'
      member -> { ::Fern::Types::ExactParameterEvaluationStrategy }, key: 'exact'
      member -> { ::Fern::Types::LlmParameterEvaluationStrategy }, key: 'llm'
      member -> { ::Fern::Types::RegexParameterEvaluationStrategy }, key: 'regex'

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
