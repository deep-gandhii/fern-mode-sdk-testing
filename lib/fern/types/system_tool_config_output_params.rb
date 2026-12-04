# frozen_string_literal: true

module Fern
  module Types
    module SystemToolConfigOutputParams
      extend ::Fern::Internal::Types::Union

      discriminant :system_tool_type
      member -> { ::Fern::Types::EndCallToolConfig }, key: 'end_call'
      member -> { ::Fern::Types::EndProcedureToolConfig }, key: 'end_procedure'
      member -> { ::Fern::Types::KnowledgeBaseToolConfig }, key: 'knowledge_base'
      member -> { ::Fern::Types::KnowledgeBaseRagToolConfig }, key: 'knowledge_base_rag'
      member -> { ::Fern::Types::LanguageDetectionToolConfig }, key: 'language_detection'
      member -> { ::Fern::Types::PlayDtmfToolConfig }, key: 'play_keypad_touch_tone'
      member -> { ::Fern::Types::SkipTurnToolConfig }, key: 'skip_turn'
      member -> { ::Fern::Types::StartProcedureToolConfig }, key: 'start_procedure'
      member -> { ::Fern::Types::TransferToAgentToolConfigOutput }, key: 'transfer_to_agent'
      member -> { ::Fern::Types::TransferToNumberToolConfigOutput }, key: 'transfer_to_number'
      member -> { ::Fern::Types::VoicemailDetectionToolConfig }, key: 'voicemail_detection'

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
