# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryMetadataCommonModel < ::Fern::Internal::Types::Model
      field :start_time_unix_secs, -> { Integer }, optional: false, nullable: false
      field :accepted_time_unix_secs, -> { Integer }, optional: true, nullable: true
      field :call_duration_secs, -> { Integer }, optional: false, nullable: false
      # Seconds the caller was held in the concurrency wait queue. Excluded from call_duration_secs and from billed time. None when the conversation was never queued.
      field :queue_wait_secs, -> { Float }, optional: true, nullable: true
      field :cost, -> { Integer }, optional: true, nullable: true
      field :deletion_settings, -> { ::Fern::Types::ConversationDeletionSettings }, optional: true, nullable: false
      field :feedback, -> { ::Fern::Types::ConversationHistoryFeedbackCommonModel }, optional: true, nullable: false
      field :authorization_method, -> { ::Fern::Types::AuthorizationMethod }, optional: true, nullable: false
      field :charging, -> { ::Fern::Types::ConversationChargingCommonModel }, optional: true, nullable: false
      field :phone_call, -> { ::Fern::Types::ConversationHistoryMetadataCommonModelPhoneCall }, optional: true, nullable: true
      field :batch_call, -> { ::Fern::Types::ConversationHistoryBatchCallModel }, optional: true, nullable: true
      field :termination_reason, -> { String }, optional: true, nullable: false
      field :error, -> { ::Fern::Types::ConversationHistoryErrorCommonModel }, optional: true, nullable: true
      field :warnings, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :main_language, -> { String }, optional: true, nullable: true
      field :rag_usage, -> { ::Fern::Types::ConversationHistoryRagUsageCommonModel }, optional: true, nullable: true
      field :text_only, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :features_usage, -> { ::Fern::Types::FeaturesUsageCommonModel }, optional: true, nullable: false
      field :eleven_assistant, -> { ::Fern::Types::ConversationHistoryElevenAssistantCommonModel }, optional: true, nullable: false
      field :initiator_id, -> { String }, optional: true, nullable: true
      # Enum representing the possible sources for conversation initiation.
      field :conversation_initiation_source, -> { ::Fern::Types::ConversationInitiationSource }, optional: true, nullable: false
      field :conversation_initiation_source_version, -> { String }, optional: true, nullable: true
      field :timezone, -> { String }, optional: true, nullable: true
      field :async_metadata, -> { ::Fern::Types::AsyncConversationMetadata }, optional: true, nullable: true
      field :whatsapp, -> { ::Fern::Types::WhatsAppConversationInfo }, optional: true, nullable: true
      field :sms, -> { ::Fern::Types::SmsConversationInfo }, optional: true, nullable: true
      field :agent_created_from, -> { ::Fern::Types::AgentDefinitionSource }, optional: true, nullable: false
      field :agent_last_updated_from, -> { ::Fern::Types::AgentDefinitionSource }, optional: true, nullable: false
      field :voice_rewards, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationVoiceRewardModel] }, optional: true, nullable: false
      # Total fiat cost of the conversation in USD, i.e. the sum of the LLM price and the non-LLM platform price (the fiat analogue of ``cost``). ``None`` when neither is set (e.g. conversations that predate fiat cost tracking).
      field :cost_fiat, -> { Float }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(conversation_initiation_source_version, 'conversation_initiation_source_version', max_length: 50)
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
