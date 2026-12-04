# frozen_string_literal: true

module Fern
  module Types
    class AgentAnalysisItemsOutput < ::Fern::Internal::Types::Model
      field :evaluation_criteria, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentAnalysisItemsOutputEvaluationCriteriaItem] }, optional: true, nullable: false
      field :data_collection, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentAnalysisItemsOutputDataCollectionItem] }, optional: true, nullable: false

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
