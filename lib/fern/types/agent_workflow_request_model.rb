# frozen_string_literal: true

module Fern
  module Types
    class AgentWorkflowRequestModel < ::Fern::Internal::Types::Model
      field :edges, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::WorkflowEdgeModelInput] }, optional: true, nullable: false
      field :nodes, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::AgentWorkflowRequestModelNodesValue] }, optional: true, nullable: false
      # Whether to prevent loops in the workflow execution.
      field :prevent_subagent_loops, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
