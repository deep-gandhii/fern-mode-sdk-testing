# frozen_string_literal: true

module Fern
  module Types
    # A webhook tool is a tool that calls an external webhook from our server
    class WebhookToolConfigOutput < ::Fern::Internal::Types::Model
      # The type of tool
      field :type, -> { ::Fern::Types::WebhookToolConfigOutputType }, optional: true, nullable: false
      field :name, -> { String }, optional: false, nullable: false
      # Description of when the tool should be used and what it does.
      field :description, -> { String }, optional: false, nullable: false
      # The maximum time in seconds to wait for the tool call to complete. Must be between 5 and 300 seconds (inclusive).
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
      field :dynamic_variables, -> { ::Fern::Types::DynamicVariablesConfig }, optional: true, nullable: false
      field :execution_mode, -> { ::Fern::Types::ToolExecutionMode }, optional: true, nullable: false
      field :api_schema, -> { ::Fern::Types::WebhookToolAPISchemaConfigOutput }, optional: false, nullable: false
      # Whether to resolve a redirect from the endpoint and return the final response. One redirect is followed, as a GET without the request body; nothing configured on this tool (headers, authentication, client certificate) is sent to the redirect target. Both the endpoint and the redirect target must use HTTPS. Not supported for API integration tools.
      field :follow_redirects, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Domains a redirect may point at, e.g. 'test.example.com'. Required when following redirects, and a target outside the list is refused.
      field :follow_redirects_allowed_domains, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(name, 'name', pattern: /^[a-zA-Z0-9_-]{1,64}$/)
        ::Fern::Validator.validate_integer!(response_timeout_secs, 'response_timeout_secs', min: 5, max: 300)
        ::Fern::Validator.validate_array!(follow_redirects_allowed_domains, 'follow_redirects_allowed_domains', max_items: 20)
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
