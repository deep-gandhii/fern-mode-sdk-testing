# frozen_string_literal: true

module Fern
  module Types
    class WorkflowStateUpdateInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::WorkflowStateUpdateInputType }, optional: true, nullable: false
      # Name of the dynamic variable to assign.
      field :variable_name, -> { String }, optional: false, nullable: false
      field :expression, -> { ::Fern::Types::AstNodeInput }, optional: false, nullable: false
      # When false, the LLM may omit the values this update relies on. The update is then skipped and the variable keeps its current value.
      field :required, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
