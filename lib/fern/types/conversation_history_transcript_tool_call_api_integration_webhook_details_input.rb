# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryTranscriptToolCallAPIIntegrationWebhookDetailsInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ConversationHistoryTranscriptToolCallAPIIntegrationWebhookDetailsInputType }, optional: true, nullable: false
      field :integration_id, -> { String }, optional: true, nullable: false
      field :credential_id, -> { String }, optional: true, nullable: false
      field :integration_connection_id, -> { String }, optional: true, nullable: false
      field :webhook_details, -> { ::Fern::Types::ConversationHistoryTranscriptToolCallWebhookDetails }, optional: false, nullable: false
      field :function_details, -> { ::Fern::Types::ConversationHistoryTranscriptToolCallIntegrationFunctionDetails }, optional: true, nullable: true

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
