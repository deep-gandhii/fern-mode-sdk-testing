# frozen_string_literal: true

module Fern
  module Types
    # Dependencies that use an auth connection
    class AuthConnectionDependencies < ::Fern::Internal::Types::Model
      field :tools, -> { ::Fern::Internal::Types::Array[::Fern::Types::AuthConnectionDependenciesToolsItem] }, optional: true, nullable: false
      field :mcp_servers, -> { ::Fern::Internal::Types::Array[::Fern::Types::AuthConnectionDependenciesMcpServersItem] }, optional: true, nullable: false
      field :integration_connections, -> { ::Fern::Internal::Types::Array[::Fern::Types::DependentIntegrationConnectionIdentifier] }, optional: true, nullable: false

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
