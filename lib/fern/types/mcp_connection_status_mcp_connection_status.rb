# frozen_string_literal: true

module Fern
  module Types
    # MCP connection status with array of integration statuses.
    class McpConnectionStatusMcpConnectionStatus < ::Fern::Internal::Types::Model
      field :integrations, -> { ::Fern::Internal::Types::Array[::Fern::Types::McpConnectionStatusMcpConnectionStatusIntegrationsItem] }, optional: true, nullable: false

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
