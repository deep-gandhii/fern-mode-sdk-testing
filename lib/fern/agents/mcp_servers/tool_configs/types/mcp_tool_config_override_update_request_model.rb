# frozen_string_literal: true

module Fern
  module Agents
    module McpServers
      module ToolConfigs
        module Types
          class McpToolConfigOverrideUpdateRequestModel < ::Fern::Internal::Types::Model
            # ID of the MCP Server.
            field :mcp_server_id, -> { String }, optional: false, nullable: false
            # Name of the MCP tool to update config overrides for.
            field :tool_name, -> { String }, optional: false, nullable: false
            # Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.
            field :environment, -> { String }, optional: true, nullable: true
            # DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.
            field :force_pre_tool_speech, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
            # If set, overrides the server's pre_tool_speech setting for this tool.
            field :pre_tool_speech, -> { ::Fern::Types::PreToolSpeechMode }, optional: true, nullable: false
            # DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.
            field :disable_interruptions, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
            # If set, overrides the server's interruption_mode setting for this tool.
            field :interruption_mode, -> { ::Fern::Types::ToolInterruptionMode }, optional: true, nullable: false
            # Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).
            field :tool_call_sound, -> { ::Fern::Agents::McpServers::ToolConfigs::Types::McpToolConfigOverrideUpdateRequestModelToolCallSound }, optional: true, nullable: true
            # If set, overrides the server's tool_call_sound_behavior setting for this tool
            field :tool_call_sound_behavior, -> { ::Fern::Types::ToolCallSoundBehavior }, optional: true, nullable: false
            # If set, overrides the server's execution_mode setting for this tool
            field :execution_mode, -> { ::Fern::Types::ToolExecutionMode }, optional: true, nullable: false
            # If set, overrides the server's response timeout for this MCP tool.
            field :response_timeout_secs, -> { Integer }, optional: true, nullable: true
            # Dynamic variable assignments for this MCP tool
            field :assignments, -> { ::Fern::Internal::Types::Array[::Fern::Types::DynamicVariableAssignment] }, optional: true, nullable: true
            # Mapping of json path to input override configuration
            field :input_overrides, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Agents::McpServers::ToolConfigs::Types::McpToolConfigOverrideUpdateRequestModelInputOverridesValue] }, optional: true, nullable: true
            # Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.
            field :response_mocks, -> { ::Fern::Internal::Types::Array[::Fern::Types::ToolResponseMockConfigInput] }, optional: true, nullable: true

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
end
