# frozen_string_literal: true

module Fern
  module Types
    # An MCP tool configuration that can be used to call MCP servers
    class McpToolConfigOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::McpToolConfigOutputType }, optional: true, nullable: false
      field :name, -> { String }, optional: false, nullable: false
      # Description of when the tool should be used and what it does.
      field :description, -> { String }, optional: false, nullable: false
      # The maximum time in seconds to wait for the MCP tool call to complete. Must be between 5 and 300 seconds (inclusive).
      field :response_timeout_secs, -> { Integer }, optional: true, nullable: false
      # DEPRECATED: use `interruption_mode` instead. If true, the user will not be able to interrupt the agent while this tool is running.
      field :disable_interruptions, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :interruption_mode, -> { ::Fern::Types::ToolInterruptionMode }, optional: true, nullable: false
      # DEPRECATED: use `pre_tool_speech` instead. If true, the agent will speak before the tool call.
      field :force_pre_tool_speech, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :pre_tool_speech, -> { ::Fern::Types::PreToolSpeechMode }, optional: true, nullable: false
      # Configuration for extracting values from tool responses and assigning them to dynamic variables
      field :assignments, -> { ::Fern::Internal::Types::Array[::Fern::Types::DynamicVariableAssignment] }, optional: true, nullable: false
      # Predefined tool call sound type to play during tool execution. If not specified, no tool call sound will be played.
      field :tool_call_sound, -> { ::Fern::Types::ToolCallSoundType }, optional: true, nullable: false
      # Determines how the tool call sound should be played.
      field :tool_call_sound_behavior, -> { ::Fern::Types::ToolCallSoundBehavior }, optional: true, nullable: false
      # Controls how tool errors are processed before being shared with the agent.
      field :tool_error_handling_mode, -> { ::Fern::Types::ToolErrorHandlingMode }, optional: true, nullable: false
      field :integration_type, -> { ::Fern::Types::IntegrationType }, optional: false, nullable: false
      # Schema for any parameters the LLM needs to provide to the MCP tool.
      field :parameters, -> { ::Fern::Types::ObjectJSONSchemaPropertyOutput }, optional: true, nullable: false
      # Defines the MCP server-level approval policy for tool execution.
      field :approval_policy, -> { ::Fern::Types::McpApprovalPolicy }, optional: true, nullable: false
      # The name of the MCP tool to call
      field :mcp_tool_name, -> { String }, optional: false, nullable: false
      # The description of the MCP tool to call
      field :mcp_tool_description, -> { String }, optional: false, nullable: false
      # The id of the MCP server to call
      field :mcp_server_id, -> { String }, optional: false, nullable: false
      # The name of the MCP server to call
      field :mcp_server_name, -> { String }, optional: false, nullable: false
      # Original inputSchema dict for consistent hashing
      field :mcp_input_schema, -> { Object }, optional: true, nullable: true
      field :execution_mode, -> { ::Fern::Types::ToolExecutionMode }, optional: true, nullable: false
      # Input parameter overrides for this tool
      field :input_overrides, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::McpToolConfigOutputInputOverridesValue] }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(name, 'name', pattern: /^[a-zA-Z0-9_-]{1,64}$/)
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
