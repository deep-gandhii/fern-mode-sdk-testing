# frozen_string_literal: true

module Fern
  module Types
    class RegexParameterEvaluationStrategy < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::RegexParameterEvaluationStrategyType }, optional: false, nullable: false
      # A regex pattern to match the agent's response against.
      field :pattern, -> { String }, optional: false, nullable: false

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
