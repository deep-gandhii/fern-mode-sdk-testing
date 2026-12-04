# frozen_string_literal: true

module Fern
  module Types
    module ConstantSchemaOverrideConstantValue
      extend ::Fern::Internal::Types::Union

      member -> { String }
      member -> { Integer }
      member -> { Float }
      member -> { ::Fern::Internal::Types::Boolean }
      member -> { ::Fern::Internal::Types::Array[Object] }
      member -> { Object }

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
