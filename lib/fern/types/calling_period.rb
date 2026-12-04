# frozen_string_literal: true

module Fern
  module Types
    class CallingPeriod < ::Fern::Internal::Types::Model
      # Days the intervals apply on, from `0` (Monday) to `6` (Sunday).
      field :weekdays, -> { ::Fern::Internal::Types::Array[Integer] }, optional: false, nullable: false
      # Windows on each of those days. They may not overlap on any day.
      field :intervals, -> { ::Fern::Internal::Types::Array[::Fern::Types::CallingIntervalPolicy] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(weekdays, 'weekdays', min_items: 1)
        ::Fern::Validator.validate_array!(intervals, 'intervals', min_items: 1)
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
