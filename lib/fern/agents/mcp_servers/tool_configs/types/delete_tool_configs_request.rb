# frozen_string_literal: true

module Fern
  module Agents
    module McpServers
      module ToolConfigs
        module Types
          class DeleteToolConfigsRequest < ::Fern::Internal::Types::Model
            # ID of the MCP Server.
            field :mcp_server_id, -> { String }, optional: false, nullable: false

            # Name of the MCP tool to remove config overrides for.
            field :tool_name, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
