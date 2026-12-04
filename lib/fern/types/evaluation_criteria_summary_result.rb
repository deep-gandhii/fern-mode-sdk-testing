# frozen_string_literal: true

module Fern
  module Types
    class EvaluationCriteriaSummaryResult < ::Fern::Internal::Types::Model
      field :result, -> { ::Fern::Types::EvaluationSuccessResult }, optional: false, nullable: false
      field :score, -> { Integer }, optional: true, nullable: true
      field :max_score, -> { Integer }, optional: true, nullable: true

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
