# frozen_string_literal: true

module Fern
  module Types
    module CreateTransferRuleParamsSmbToolType
      extend ::Fern::Internal::Types::Enum

      CREATE_TRANSFER_RULE = :create_transfer_rule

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
