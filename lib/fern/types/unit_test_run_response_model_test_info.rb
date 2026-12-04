# frozen_string_literal: true

module Fern
  module Types
    module UnitTestRunResponseModelTestInfo
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ResponseUnitTestModel }, key: 'llm'
      member -> { ::Fern::Types::SimulationTestModel }, key: 'simulation'
      member -> { ::Fern::Types::ToolCallUnitTestModel }, key: 'tool'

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
