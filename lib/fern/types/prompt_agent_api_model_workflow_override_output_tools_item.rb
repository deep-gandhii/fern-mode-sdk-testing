# frozen_string_literal: true

module Fern
  module Types
    module PromptAgentAPIModelWorkflowOverrideOutputToolsItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::APIIntegrationWebhookToolConfigOutput }, key: 'api_integration_webhook'
      member -> { ::Fern::Types::ClientToolConfigOutput }, key: 'client'
      member -> { ::Fern::Types::McpToolConfigOutput }, key: 'mcp'
      member -> { ::Fern::Types::SmbToolConfig }, key: 'smb'
      member -> { ::Fern::Types::SystemToolConfigOutput }, key: 'system'
      member -> { ::Fern::Types::WebhookToolConfigOutput }, key: 'webhook'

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
