# frozen_string_literal: true

module Fern
  module Types
    class AgentWorkspaceOverridesOutput < ::Fern::Internal::Types::Model
      # The webhook to send conversation initiation client data to
      field :conversation_initiation_client_data_webhook, -> { ::Fern::Types::ConversationInitiationClientDataWebhook }, optional: true, nullable: false
      field :webhooks, -> { ::Fern::Types::ConvAiWebhooks }, optional: true, nullable: false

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
