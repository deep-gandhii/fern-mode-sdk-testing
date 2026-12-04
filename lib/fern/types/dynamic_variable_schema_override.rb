# frozen_string_literal: true

module Fern
  module Types
    class DynamicVariableSchemaOverride < ::Fern::Internal::Types::Model
      field :source, -> { ::Fern::Types::DynamicVariableSchemaOverrideSource }, optional: true, nullable: false
      # The name of the dynamic variable to use
      field :dynamic_variable, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(dynamic_variable, 'dynamic_variable', min_length: 1)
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
