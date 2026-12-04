# frozen_string_literal: true

module Fern
  module Types
    class QueryParamsJSONSchemaOutput < ::Fern::Internal::Types::Model
      field :properties, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::QueryParamsJSONSchemaOutputPropertiesValue] }, optional: false, nullable: false
      field :required, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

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
