# frozen_string_literal: true

module Fern
  module Types
    module ContextUsageClientEventType
      extend ::Fern::Internal::Types::Enum

      CONTEXT_USAGE = :context_usage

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
