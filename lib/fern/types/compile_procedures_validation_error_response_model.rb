# frozen_string_literal: true

module Fern
  module Types
    class CompileProceduresValidationErrorResponseModel < ::Fern::Internal::Types::Model
      # Validation errors keyed by procedure ID.
      field :errors, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Internal::Types::Array[::Fern::Types::ProcedureValidationError]] }, optional: false, nullable: false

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
