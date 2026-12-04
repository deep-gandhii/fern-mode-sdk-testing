# frozen_string_literal: true

module Fern
  module Types
    # Wrapper for anyOf/allOf composition constraints scoped to required fields.
    class RequiredConstraints < ::Fern::Internal::Types::Model
      field :any_of, -> { ::Fern::Internal::Types::Array[::Fern::Types::RequiredConstraint] }, optional: true, nullable: false
      field :all_of, -> { ::Fern::Internal::Types::Array[::Fern::Types::RequiredConstraint] }, optional: true, nullable: false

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
