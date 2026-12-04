# frozen_string_literal: true

module Fern
  module Agents
    module McpServers
      module Types
        module McpServerConfigUpdateRequestModelRequestMetaValue
          extend ::Fern::Internal::Types::Union

          member -> { String }
          member -> { Integer }
          member -> { Float }
          member -> { ::Fern::Internal::Types::Boolean }
          member -> { ::Fern::Types::ConvAiSecretLocator }
          member -> { ::Fern::Types::ConvAiDynamicVariable }
          member -> { ::Fern::Types::ConvAiEnvVarLocator }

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
