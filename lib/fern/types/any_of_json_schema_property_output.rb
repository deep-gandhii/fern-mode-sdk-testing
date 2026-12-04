# frozen_string_literal: true

module Fern
  module Types
    class AnyOfJSONSchemaPropertyOutput < ::Fern::Internal::Types::Model
      # The object shapes the value can take.
      field :any_of, -> { ::Fern::Internal::Types::Array[::Fern::Types::ObjectJSONSchemaPropertyOutput] }, optional: false, nullable: false
      # The property every branch declares as a required string with a single enum value; that value names the branch.
      field :discriminator, -> { String }, optional: false, nullable: false
      # What the value is, for the LLM.
      field :description, -> { String }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(any_of, 'any_of', min_items: 2)
        ::Fern::Validator.validate_string!(discriminator, 'discriminator', min_length: 1)
      end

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
