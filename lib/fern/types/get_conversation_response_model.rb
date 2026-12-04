# frozen_string_literal: true

module Fern
  module Types
    class GetConversationResponseModel < ::Fern::Internal::Types::Model
      field :agent_id, -> { String }, optional: false, nullable: false
      field :agent_name, -> { String }, optional: true, nullable: true
      field :conversation_product, -> { String }, optional: true, nullable: false
      field :status, -> { ::Fern::Types::GetConversationResponseModelStatus }, optional: false, nullable: false
      field :user_id, -> { String }, optional: true, nullable: true
      field :branch_id, -> { String }, optional: true, nullable: true
      # The ID of the agent version used for this conversation
      field :version_id, -> { String }, optional: true, nullable: true
      field :metadata, -> { ::Fern::Types::ConversationHistoryMetadataCommonModel }, optional: false, nullable: false
      field :analysis, -> { ::Fern::Types::ConversationHistoryAnalysisCommonModel }, optional: true, nullable: true
      # Number of user transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted.
      field :user_message_count, -> { Integer }, optional: true, nullable: true
      # Number of agent transcript turns with text; tool-only turns are not counted. `null` for older conversations before this field whose transcript was deleted.
      field :agent_message_count, -> { Integer }, optional: true, nullable: true
      field :visited_agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::VisitedAgentRef] }, optional: true, nullable: false
      field :conversation_initiation_client_data, -> { ::Fern::Types::ConversationInitiationClientDataRequestOutput }, optional: true, nullable: false
      field :environment, -> { String }, optional: true, nullable: false
      field :conversation_id, -> { String }, optional: false, nullable: false
      field :has_audio, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :has_user_audio, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :has_response_audio, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :has_auxiliary_audio, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :transcript, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptResponseModel] }, optional: false, nullable: false
      # Conversation tag ids assigned to this conversation.
      field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      # OpenTelemetry trace payload when the request uses format=opentelemetry; otherwise omitted.
      field :otlp_traces, -> { Object }, optional: true, nullable: true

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
