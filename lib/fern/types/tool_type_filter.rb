# frozen_string_literal: true

module Fern
  module Types
    module ToolTypeFilter
      extend ::Fern::Internal::Types::Enum

      WEBHOOK = :webhook
      CLIENT = :client
      API_INTEGRATION_WEBHOOK = :api_integration_webhook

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
