# frozen_string_literal: true

module Fern
  module Types
    module ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult
      extend ::Fern::Internal::Types::Union

      discriminant :result_type
      member -> { ::Fern::Types::DummyToolResultModel }, key: 'dummy'
      member -> { ::Fern::Types::EndCallToolResultModel }, key: 'end_call_success'
      member -> { ::Fern::Types::EndProcedureToolResultErrorModel }, key: 'end_procedure_error'
      member -> { ::Fern::Types::EndProcedureToolResultSuccessModel }, key: 'end_procedure_success'
      member -> { ::Fern::Types::KnowledgeBaseRagToolResultModel }, key: 'knowledge_base_rag_success'
      member -> { ::Fern::Types::KnowledgeBaseToolResultModel }, key: 'knowledge_base_success'
      member -> { ::Fern::Types::LanguageDetectionToolResultModel }, key: 'language_detection_success'
      member -> { ::Fern::Types::PlayDtmfResultErrorModel }, key: 'play_dtmf_error'
      member -> { ::Fern::Types::PlayDtmfResultSuccessModel }, key: 'play_dtmf_success'
      member -> { ::Fern::Types::SkipTurnToolResponseModel }, key: 'skip_turn_success'
      member -> { ::Fern::Types::StartProcedureToolResultErrorModel }, key: 'start_procedure_error'
      member -> { ::Fern::Types::StartProcedureToolResultSuccessModel }, key: 'start_procedure_success'
      member -> { ::Fern::Types::TestToolResultModel }, key: 'testing_tool_result'
      member -> { ::Fern::Types::TransferToAgentToolResultErrorModel }, key: 'transfer_to_agent_error'
      member -> { ::Fern::Types::TransferToAgentToolResultSuccessModelOutput }, key: 'transfer_to_agent_success'
      member -> { ::Fern::Types::TransferToNumberResultAmazonConnectSuccessModel }, key: 'transfer_to_number_amazon_connect_success'
      member -> { ::Fern::Types::TransferToNumberResultErrorModel }, key: 'transfer_to_number_error'
      member -> { ::Fern::Types::TransferToNumberResultExotelSuccessModel }, key: 'transfer_to_number_exotel_success'
      member -> { ::Fern::Types::TransferToNumberResultSipSuccessModel }, key: 'transfer_to_number_sip_success'
      member -> { ::Fern::Types::TransferToNumberResultTwilioSuccessModel }, key: 'transfer_to_number_twilio_success'
      member -> { ::Fern::Types::VoiceMailDetectionResultSuccessModel }, key: 'voicemail_detection_success'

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
