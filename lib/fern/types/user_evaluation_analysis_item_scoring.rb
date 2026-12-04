# frozen_string_literal: true

module Fern
  module Types
    module UserEvaluationAnalysisItemScoring
      extend ::Fern::Internal::Types::Union

      discriminant :mode
      member -> { ::Fern::Types::BinaryScoring }, key: 'binary'
      member -> { ::Fern::Types::NumericUniformScoring }, key: 'numeric_uniform'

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
