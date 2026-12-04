# frozen_string_literal: true

module Fern
  module Types
    class ContextUsage < ::Fern::Internal::Types::Model
      field :context_usage_event, -> { ::Fern::Types::ContextUsageContextUsageEvent }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::ContextUsageType }, optional: true, nullable: false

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
