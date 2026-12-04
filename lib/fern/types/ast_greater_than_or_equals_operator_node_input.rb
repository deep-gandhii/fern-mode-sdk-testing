# frozen_string_literal: true

module Fern
  module Types
    class AstGreaterThanOrEqualsOperatorNodeInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AstGreaterThanOrEqualsOperatorNodeInputType }, optional: true, nullable: false
      field :left, -> { ::Fern::Types::AstNodeInput }, optional: false, nullable: false
      field :right, -> { ::Fern::Types::AstNodeInput }, optional: false, nullable: false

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
