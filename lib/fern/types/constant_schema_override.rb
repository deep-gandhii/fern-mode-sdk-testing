# frozen_string_literal: true

module Fern
  module Types
    class ConstantSchemaOverride < ::Fern::Internal::Types::Model
      field :source, -> { ::Fern::Types::ConstantSchemaOverrideSource }, optional: true, nullable: false
      # The constant value to use
      field :constant_value, -> { ::Fern::Types::ConstantSchemaOverrideConstantValue }, optional: false, nullable: true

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
