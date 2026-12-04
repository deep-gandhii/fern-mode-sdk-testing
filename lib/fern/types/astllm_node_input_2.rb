# frozen_string_literal: true

module Fern
  module Types
    class AstllmNodeInput2 < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AstllmNodeInput2Type }, optional: true, nullable: false
      # The prompt to evaluate to a boolean value. Deprecated. Use a boolean schema instead.
      field :prompt, -> { String }, optional: false, nullable: false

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
