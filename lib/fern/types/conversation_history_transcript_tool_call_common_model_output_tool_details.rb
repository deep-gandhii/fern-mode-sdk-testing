# frozen_string_literal: true

module Fern
  module Types
    module ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ConversationHistoryTranscriptToolCallAPIIntegrationWebhookDetailsOutput }, key: 'api_integration_webhook'
      member -> { ::Fern::Types::ConversationHistoryTranscriptToolCallClientDetails }, key: 'client'
      member -> { ::Fern::Types::ConversationHistoryTranscriptToolCallMcpDetails }, key: 'mcp'
      member -> { ::Fern::Types::ConversationHistoryTranscriptToolCallWebhookDetails }, key: 'webhook'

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
