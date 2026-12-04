# frozen_string_literal: true

module Fern
  module Types
    class UnitTestToolCallEvaluationModelOutput < ::Fern::Internal::Types::Model
      # Parameters to evaluate for the agent's tool call. If empty, the tool call parameters are not evaluated.
      field :parameters, -> { ::Fern::Internal::Types::Array[::Fern::Types::UnitTestToolCallParameter] }, optional: true, nullable: false
      # The tool to evaluate a call against.
      field :referenced_tool, -> { ::Fern::Types::ReferencedToolCommonModel }, optional: true, nullable: false
      # Whether to verify that the tool was NOT called.
      field :verify_absence, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Configuration for testing workflow node transitions. When set, the test will verify the agent transitions to the specified workflow node.
      field :workflow_node_transition, -> { ::Fern::Types::UnitTestWorkflowNodeTransitionEvaluationNodeID }, optional: true, nullable: false
      # Evaluate guardrails triggered by the generated agent turn.
      field :guardrail_trigger, -> { ::Fern::Types::UnitTestGuardrailTriggerEvaluationModel }, optional: true, nullable: false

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
