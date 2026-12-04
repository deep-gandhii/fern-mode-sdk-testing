# frozen_string_literal: true

module Fern
  module Types
    # SMB tool configuration that wraps SMB tool parameters.
    class SmbToolConfig < ::Fern::Internal::Types::Model
      # Tool type identifier
      field :type, -> { ::Fern::Types::SmbToolConfigType }, optional: true, nullable: false
      field :name, -> { String }, optional: false, nullable: false
      # Description of when the tool should be used and what it does.
      field :description, -> { String }, optional: true, nullable: false
      # The maximum time in seconds to wait for the tool call to complete.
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
      # User-facing tooltip for the procedure reference picker. Not sent to the LLM.
      field :human_description, -> { String }, optional: true, nullable: false
      # Whether this tool is enabled for the agent
      field :enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :params, -> { ::Fern::Types::SmbToolConfigParams }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(name, 'name', pattern: /^[a-zA-Z0-9_-]{1,64}$/)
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
