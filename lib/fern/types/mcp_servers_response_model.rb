# frozen_string_literal: true

module Fern
  module Types
    # Response model for a list of MCP Server configurations.
    class McpServersResponseModel < ::Fern::Internal::Types::Model
      field :mcp_servers, -> { ::Fern::Internal::Types::Array[::Fern::Types::McpServerResponseModel] }, optional: false, nullable: false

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
