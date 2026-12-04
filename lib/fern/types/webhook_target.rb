# frozen_string_literal: true

module Fern
  module Types
    module WebhookTarget
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::WebhookTargetAll }, key: 'all'
      member -> { ::Fern::Types::WebhookTargetIDs }, key: 'ids'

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
