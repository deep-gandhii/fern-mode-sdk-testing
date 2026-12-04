# frozen_string_literal: true

module Fern
  module Types
    class WorkflowToolNestedToolsStepModelOutput < ::Fern::Internal::Types::Model
      field :step_latency_secs, -> { Float }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::WorkflowToolNestedToolsStepModelOutputType }, optional: true, nullable: false
      field :node_id, -> { String }, optional: false, nullable: false
      field :requests, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptToolCallCommonModelOutput] }, optional: false, nullable: false
      field :results, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkflowToolNestedToolsStepModelOutputResultsItem] }, optional: false, nullable: false
      field :is_successful, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
