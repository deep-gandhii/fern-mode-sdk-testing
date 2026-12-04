# frozen_string_literal: true

module Fern
  module Agents
    module McpServers
      module Types
        # Unified request model for updating MCP Server configuration.
        class McpServerConfigUpdateRequestModel < ::Fern::Internal::Types::Model
          # ID of the MCP Server.
          field :mcp_server_id, -> { String }, optional: false, nullable: false
          # The approval mode to set for the MCP server
          field :approval_policy, -> { ::Fern::Types::McpApprovalPolicy }, optional: true, nullable: false
          # DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.
          field :force_pre_tool_speech, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
          # If set, overrides the server's pre_tool_speech setting for this tool.
          field :pre_tool_speech, -> { ::Fern::Types::PreToolSpeechMode }, optional: true, nullable: false
          # DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.
          field :disable_interruptions, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
          # If set, overrides the server's interruption_mode setting for this tool.
          field :interruption_mode, -> { ::Fern::Types::ToolInterruptionMode }, optional: true, nullable: false
          # Predefined tool call sound type to play during tool execution for all tools from this MCP server
          field :tool_call_sound, -> { ::Fern::Types::ToolCallSoundType }, optional: true, nullable: false
          # Determines when the tool call sound should play for all tools from this MCP server
          field :tool_call_sound_behavior, -> { ::Fern::Types::ToolCallSoundBehavior }, optional: true, nullable: false
          # If set, overrides the server's execution_mode setting for this tool
          field :execution_mode, -> { ::Fern::Types::ToolExecutionMode }, optional: true, nullable: false
          # The maximum time in seconds to wait for each MCP tool call to complete.
          field :response_timeout_secs, -> { Integer }, optional: true, nullable: true
          # The headers to include in requests to the MCP server
          field :request_headers, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Agents::McpServers::Types::McpServerConfigUpdateRequestModelRequestHeadersValue] }, optional: true, nullable: true
          # Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call.
          field :request_meta, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Agents::McpServers::Types::McpServerConfigUpdateRequestModelRequestMetaValue] }, optional: true, nullable: true
          # Whether to disable HTTP compression for this MCP server
          field :disable_compression, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
          # Optional secret token for authentication with this MCP server
          field :secret_token, -> { ::Fern::Types::ConvAiSecretLocator }, optional: true, nullable: false
          # Optional auth connection to use for authentication with this MCP server
          field :auth_connection, -> { ::Fern::Agents::McpServers::Types::McpServerConfigUpdateRequestModelAuthConnection }, optional: true, nullable: true

          def validate!
            ::Fern::Validator.validate_integer!(response_timeout_secs, 'response_timeout_secs', min: 5, max: 300)
          end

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
