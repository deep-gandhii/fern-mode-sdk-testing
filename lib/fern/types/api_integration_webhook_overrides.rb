# frozen_string_literal: true

module Fern
  module Types
    class APIIntegrationWebhookOverrides < ::Fern::Internal::Types::Model
      field :schema_overrides, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::APIIntegrationWebhookOverridesSchemaOverridesValue] }, optional: true, nullable: true
      field :response_filter_mode, -> { ::Fern::Types::ResponseFilterMode }, optional: true, nullable: false
      field :response_filters, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      field :request_headers, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::APIIntegrationWebhookOverridesRequestHeadersValue] }, optional: true, nullable: true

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
