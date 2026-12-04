# frozen_string_literal: true

module Fern
  module Types
    module SubtitlingRateLimitedErrorMessageType
      extend ::Fern::Internal::Types::Enum

      RATE_LIMITED = :rate_limited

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
