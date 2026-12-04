# frozen_string_literal: true

module Fern
  module Types
    class Interruption < ::Fern::Internal::Types::Model
      field :interruption_event, -> { ::Fern::Types::InterruptionInterruptionEvent }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::InterruptionType }, optional: true, nullable: false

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
