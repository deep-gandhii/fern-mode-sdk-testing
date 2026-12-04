# frozen_string_literal: true

module Fern
  module Types
    module SmbAgentType
      extend ::Fern::Internal::Types::Enum

      CUSTOMER_FACING = :customer_facing
      ASSISTANT = :assistant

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
