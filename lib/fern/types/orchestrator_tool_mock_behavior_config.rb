# frozen_string_literal: true

module Fern
  module Types
    # Orchestrator-side config: tools are identified by resolved names.
    class OrchestratorToolMockBehaviorConfig < ::Fern::Internal::Types::Model
      field :mocking_strategy, -> { ::Fern::Types::MockingStrategy }, optional: true, nullable: false
      field :fallback_strategy, -> { ::Fern::Types::MockNoMatchBehavior }, optional: true, nullable: false
      # Tool names to mock. Only used when mocking_strategy is 'selected'.
      field :mocked_tool_names, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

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
