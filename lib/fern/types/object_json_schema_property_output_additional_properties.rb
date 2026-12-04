# frozen_string_literal: true

module Fern
  module Types
    module ObjectJSONSchemaPropertyOutputAdditionalProperties
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::LiteralJSONSchemaProperty }
      member -> { ::Fern::Types::ObjectJSONSchemaPropertyOutput }
      member -> { ::Fern::Types::ArrayJSONSchemaPropertyOutput }
      member -> { ::Fern::Types::AnyOfJSONSchemaPropertyOutput }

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
