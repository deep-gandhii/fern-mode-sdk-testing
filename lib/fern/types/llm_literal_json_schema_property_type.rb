# frozen_string_literal: true

module Fern
  module Types
    module LlmLiteralJSONSchemaPropertyType
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::Type12 }
      member -> { ::Fern::Internal::Types::Array[String] }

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
