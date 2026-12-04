# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryTranscriptAPIIntegrationWebhookToolsResultCommonModelOutput < ::Fern::Internal::Types::Model
      field :request_id, -> { String }, optional: false, nullable: false
      field :tool_name, -> { String }, optional: false, nullable: false
      # ID of the tool that produced this result: a workspace tool ID, 'mcp:<server_id>:<tool_name>' for MCP tools, or '__system_<tool_name>' for system tools. Not set for conversations recorded before tool IDs were tracked.
      field :tool_id, -> { String }, optional: false, nullable: true
      field :result_value, -> { String }, optional: false, nullable: false
      field :is_error, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :is_blocked, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :tool_has_been_called, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :tool_latency_secs, -> { Float }, optional: false, nullable: false
      field :error_type, -> { String }, optional: false, nullable: false
      field :raw_error_message, -> { String }, optional: false, nullable: false
      field :dynamic_variable_updates, -> { ::Fern::Internal::Types::Array[::Fern::Types::DynamicVariableUpdateCommonModel] }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::ConversationHistoryTranscriptAPIIntegrationWebhookToolsResultCommonModelOutputType }, optional: false, nullable: false
      field :integration_id, -> { String }, optional: false, nullable: false
      field :credential_id, -> { String }, optional: false, nullable: false
      field :integration_connection_id, -> { String }, optional: false, nullable: false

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
