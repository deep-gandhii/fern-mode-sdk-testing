# frozen_string_literal: true

module Fern
  module Types
    class OrderDeliverablesResponse < ::Fern::Internal::Types::Model
      # The list of delivered files for the order. Empty if the order is not yet completed.
      field :deliverables, -> { ::Fern::Internal::Types::Array[::Fern::Types::DeliverableInfo] }, optional: false, nullable: false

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
