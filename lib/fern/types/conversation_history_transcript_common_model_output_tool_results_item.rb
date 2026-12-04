# frozen_string_literal: true

module Fern
  module Types
    module ConversationHistoryTranscriptCommonModelOutputToolResultsItem
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::ConversationHistoryTranscriptOtherToolsResultCommonModel }
      member -> { ::Fern::Types::ConversationHistoryTranscriptSystemToolResultCommonModelOutput }
      member -> { ::Fern::Types::ConversationHistoryTranscriptAPIIntegrationWebhookToolsResultCommonModelOutput }
      member -> { ::Fern::Types::ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput }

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
