# frozen_string_literal: true

module Fern
  module Types
    class Final < ::Fern::Internal::Types::Model
      # Marks the end of the closing flush sequence.
      field :is_final, -> { ::Fern::Types::FinalIsFinal }, optional: false, nullable: false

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
