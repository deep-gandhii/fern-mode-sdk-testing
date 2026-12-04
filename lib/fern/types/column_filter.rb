# frozen_string_literal: true

module Fern
  module Types
    class ColumnFilter < ::Fern::Internal::Types::Model
      field :column, -> { String }, optional: false, nullable: false
      field :operation, -> { ::Fern::Types::ColumnFilterOperation }, optional: false, nullable: false
      field :values, -> { ::Fern::Internal::Types::Array[::Fern::Types::ColumnFilterValuesItem] }, optional: false, nullable: false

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
