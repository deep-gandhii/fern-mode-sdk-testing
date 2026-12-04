# frozen_string_literal: true

module Fern
  module Types
    class McpConnectionStatus < ::Fern::Internal::Types::Model
      # MCP connection status with array of integration statuses.
      field :mcp_connection_status, -> { ::Fern::Types::McpConnectionStatusMcpConnectionStatus }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::McpConnectionStatusType }, optional: true, nullable: false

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
