# frozen_string_literal: true

module Fern
  module Types
    class TopicMetricsAggregate < ::Fern::Internal::Types::Model
      field :conversation_count, -> { Integer }, optional: true, nullable: false
      field :sentiment, -> { ::Fern::Types::TopicSentimentAggregate }, optional: true, nullable: true
      field :evaluation_criteria, -> { ::Fern::Internal::Types::Array[::Fern::Types::TopicEvaluationCriteriaAggregate] }, optional: true, nullable: false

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
