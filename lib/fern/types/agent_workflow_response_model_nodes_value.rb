# frozen_string_literal: true

module Fern
  module Types
    module AgentWorkflowResponseModelNodesValue
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::WorkflowEndNodeModelOutput }, key: 'end'
      member -> { ::Fern::Types::WorkflowOverrideAgentNodeModelOutput }, key: 'override_agent'
      member -> { ::Fern::Types::WorkflowPhoneNumberNodeModelOutput }, key: 'phone_number'
      member -> { ::Fern::Types::WorkflowSayNodeModelOutput }, key: 'say'
      member -> { ::Fern::Types::WorkflowStandaloneAgentNodeModelOutput }, key: 'standalone_agent'
      member -> { ::Fern::Types::WorkflowStartNodeModelOutput }, key: 'start'
      member -> { ::Fern::Types::WorkflowStartProcedureNodeModelOutput }, key: 'start_procedure'
      member -> { ::Fern::Types::WorkflowToolNodeModelOutput }, key: 'tool'
      member -> { ::Fern::Types::WorkflowUpdateStateNodeModelOutput }, key: 'update_state'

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
