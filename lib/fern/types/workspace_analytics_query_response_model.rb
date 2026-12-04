# frozen_string_literal: true

module Fern
  module Types
    class WorkspaceAnalyticsQueryResponseModel < ::Fern::Internal::Types::Model
      field :columns, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :column_types, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkspaceAnalyticsQueryResponseModelColumnTypesItem] }, optional: false, nullable: false
      field :rows, -> { ::Fern::Internal::Types::Array[::Fern::Internal::Types::Array[::Fern::Types::WorkspaceAnalyticsQueryResponseModelRowsItemItem]] }, optional: false, nullable: false
      field :column_units, -> { ::Fern::Internal::Types::Array[::Fern::Types::ColumnUnit] }, optional: false, nullable: false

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
