# frozen_string_literal: true

module Fern
  module Types
    class CreateSecretEnvironmentVariableRequest < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::CreateSecretEnvironmentVariableRequestType }, optional: false, nullable: false
      # Unique label for the environment variable.
      field :label, -> { String }, optional: false, nullable: false
      # Environment-specific secret references. Must include 'production' key.
      field :values, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::EnvironmentVariableSecretValueRequest] }, optional: false, nullable: false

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
