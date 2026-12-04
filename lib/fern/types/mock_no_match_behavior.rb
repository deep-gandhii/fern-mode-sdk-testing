# frozen_string_literal: true

module Fern
  module Types
    module MockNoMatchBehavior
      extend ::Fern::Internal::Types::Enum

      CALL_REAL_TOOL = :call_real_tool
      RAISE_ERROR = :raise_error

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
