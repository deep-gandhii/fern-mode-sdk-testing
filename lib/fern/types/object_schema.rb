# frozen_string_literal: true

module Fern
  module Types
    class ObjectSchema < ::Fern::Internal::Types::Model
      field :title, -> { String }, optional: true, nullable: true
      field :description, -> { String }, optional: true, nullable: true
      field :type, -> { ::Fern::Types::ObjectSchemaType }, optional: true, nullable: false
      field :properties, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::ContentSchema] }, optional: true, nullable: false
      field :required, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(description, 'description', max_length: 500)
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
