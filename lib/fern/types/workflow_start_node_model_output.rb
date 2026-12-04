# frozen_string_literal: true

module Fern
  module Types
    class WorkflowStartNodeModelOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::WorkflowStartNodeModelOutputType }, optional: false, nullable: false
      field :position, -> { ::Fern::Types::PositionOutput }, optional: false, nullable: false
      # The ids of outgoing edges in the order they should be evaluated.
      field :edge_order, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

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
