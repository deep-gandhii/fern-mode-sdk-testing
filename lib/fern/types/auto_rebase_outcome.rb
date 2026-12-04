# frozen_string_literal: true

module Fern
  module Types
    module AutoRebaseOutcome
      extend ::Fern::Internal::Types::Enum

      SUCCEEDED = :succeeded
      CONFLICT = :conflict
      NO_COMMON_ANCESTOR = :no_common_ancestor
      REJECTED = :rejected
      ERROR = :error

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
