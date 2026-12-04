# frozen_string_literal: true

module Fern
  module Types
    # Deliver the result to all of the workspace's configured flows webhooks.
    class WebhookTargetAll < ::Fern::Internal::Types::Model
      # Send the result to all of the workspace's configured flows webhooks.
      field :type, -> { ::Fern::Types::WebhookTargetAllType }, optional: false, nullable: false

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
