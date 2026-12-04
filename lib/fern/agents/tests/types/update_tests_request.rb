# frozen_string_literal: true

module Fern
  module Agents
    module Tests
      module Types
        module UpdateTestsRequest
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Types::UpdateResponseUnitTestRequest }
          member -> { ::Fern::Types::UpdateToolCallUnitTestRequest }
          member -> { ::Fern::Types::UpdateSimulationTestRequest }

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
  end
end
