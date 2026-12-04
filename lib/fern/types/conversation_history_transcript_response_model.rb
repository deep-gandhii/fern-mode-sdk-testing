# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryTranscriptResponseModel < ::Fern::Internal::Types::Model
      field :role, -> { ::Fern::Types::ConversationHistoryTranscriptResponseModelRole }, optional: false, nullable: false
      field :agent_metadata, -> { ::Fern::Types::AgentMetadata }, optional: true, nullable: false
      field :message, -> { String }, optional: true, nullable: true
      field :multivoice_message, -> { ::Fern::Types::ConversationHistoryMultivoiceMessageModel }, optional: true, nullable: false
      field :tool_calls, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptToolCallCommonModelOutput] }, optional: true, nullable: false
      field :tool_results, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptResponseModelToolResultsItem] }, optional: true, nullable: false
      field :feedback, -> { ::Fern::Types::UserFeedback }, optional: true, nullable: false
      field :llm_override, -> { String }, optional: true, nullable: true
      field :producing_llm, -> { String }, optional: true, nullable: true
      field :time_in_call_secs, -> { Integer }, optional: false, nullable: false
      field :conversation_turn_metrics, -> { ::Fern::Types::ConversationTurnMetrics }, optional: true, nullable: false
      field :rag_retrieval_info, -> { ::Fern::Types::RagRetrievalInfo }, optional: true, nullable: false
      field :llm_usage, -> { ::Fern::Types::LlmUsageOutput }, optional: true, nullable: false
      field :interrupted, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :ignored_as_backchannel, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :platform_event, -> { ::Fern::Types::TranscriptPlatformEvent }, optional: true, nullable: false
      field :original_message, -> { String }, optional: true, nullable: true
      field :reasoning, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationReasoningModel] }, optional: true, nullable: false
      field :source_medium, -> { ::Fern::Types::ChatSourceMedium }, optional: true, nullable: false
      field :source_event_id, -> { Integer }, optional: true, nullable: true
      field :used_static_kb_document_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :user_identifier, -> { String }, optional: true, nullable: true
      field :id, -> { String }, optional: true, nullable: true
      field :created_at_unix_ms, -> { Integer }, optional: true, nullable: true
      field :triggered_guardrails, -> { ::Fern::Internal::Types::Array[::Fern::Types::TriggeredGuardrailCommonModel] }, optional: true, nullable: false
      # Deprecated: the first attachment on this turn. Use `file_inputs` to see every attachment.
      field :file_input, -> { ::Fern::Types::ConversationHistoryTranscriptFileInputResponseModel }, optional: true, nullable: true
      # All files attached to this turn, in the order the user attached them.
      field :file_inputs, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptFileInputResponseModel] }, optional: true, nullable: false
      field :contextual_update_info, -> { ::Fern::Types::ContextualUpdateInfo }, optional: true, nullable: true
      field :reasoned, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
