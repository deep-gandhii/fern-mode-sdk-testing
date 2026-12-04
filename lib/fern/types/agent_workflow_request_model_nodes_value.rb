# frozen_string_literal: true

module Fern
  module Types
    module AgentWorkflowRequestModelNodesValue
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::WorkflowEndNodeModelInput }, key: 'end'
      member -> { ::Fern::Types::WorkflowOverrideAgentNodeModelInput }, key: 'override_agent'
      member -> { ::Fern::Types::WorkflowPhoneNumberNodeModelInput }, key: 'phone_number'
      member -> { ::Fern::Types::WorkflowSayNodeModelInput }, key: 'say'
      member -> { ::Fern::Types::WorkflowStandaloneAgentNodeModelInput }, key: 'standalone_agent'
      member -> { ::Fern::Types::WorkflowStartNodeModelInput }, key: 'start'
      member -> { ::Fern::Types::WorkflowStartProcedureNodeModelInput }, key: 'start_procedure'
      member -> { ::Fern::Types::WorkflowToolNodeModelInput }, key: 'tool'
      member -> { ::Fern::Types::WorkflowUpdateStateNodeModelInput }, key: 'update_state'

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
