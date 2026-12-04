# frozen_string_literal: true

module Fern
  module Agents
    module McpServers
      module Types
        class DeleteMcpServersRequest < ::Fern::Internal::Types::Model
          # ID of the MCP Server.
          field :mcp_server_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
