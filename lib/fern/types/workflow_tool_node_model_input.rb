# frozen_string_literal: true

module Fern
  module Types
    class WorkflowToolNodeModelInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::WorkflowToolNodeModelInputType }, optional: true, nullable: false
      field :position, -> { ::Fern::Types::PositionInput }, optional: true, nullable: false
      # The ids of outgoing edges in the order they should be evaluated.
      field :edge_order, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      # List of tools to execute in parallel. The entire node is considered successful if all tools are executed successfully.
      field :tools, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkflowToolLocator] }, optional: true, nullable: false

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
