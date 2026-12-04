# frozen_string_literal: true

module Fern
  module Types
    module PromptAgentAPIModelWorkflowOverrideInputToolsItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::APIIntegrationWebhookToolConfigInput }, key: 'api_integration_webhook'
      member -> { ::Fern::Types::ClientToolConfigInput }, key: 'client'
      member -> { ::Fern::Types::SmbToolConfig }, key: 'smb'
      member -> { ::Fern::Types::SystemToolConfigInput }, key: 'system'
      member -> { ::Fern::Types::WebhookToolConfigInput }, key: 'webhook'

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
