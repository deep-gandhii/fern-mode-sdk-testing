# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryAnalysisCommonModel < ::Fern::Internal::Types::Model
      field :evaluation_criteria_results, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::ConversationHistoryEvaluationCriteriaResultCommonModel] }, optional: true, nullable: false
      field :data_collection_results, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::DataCollectionResultCommonModel] }, optional: true, nullable: false
      field :evaluation_criteria_results_list, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryEvaluationCriteriaResultCommonModel] }, optional: true, nullable: false
      field :data_collection_results_list, -> { ::Fern::Internal::Types::Array[::Fern::Types::DataCollectionResultCommonModel] }, optional: true, nullable: false
      field :call_successful, -> { ::Fern::Types::EvaluationSuccessResult }, optional: false, nullable: false
      field :call_success_score, -> { Float }, optional: true, nullable: true
      field :transcript_summary, -> { String }, optional: false, nullable: false
      field :call_summary_title, -> { String }, optional: true, nullable: true
      field :scoped, -> { ::Fern::Internal::Types::Array[::Fern::Types::ScopedAnalysisResult] }, optional: true, nullable: false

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
