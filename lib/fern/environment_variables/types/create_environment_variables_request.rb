# frozen_string_literal: true

module Fern
  module EnvironmentVariables
    module Types
      module CreateEnvironmentVariablesRequest
        extend ::Fern::Internal::Types::Union

        discriminant :type
        member -> { ::Fern::Types::CreateStringEnvironmentVariableRequest }, key: 'string'
        member -> { ::Fern::Types::CreateSecretEnvironmentVariableRequest }, key: 'secret'
        member -> { ::Fern::Types::CreateAuthConnectionEnvironmentVariableRequest }, key: 'auth_connection'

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
