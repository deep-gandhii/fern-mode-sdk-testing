# frozen_string_literal: true

module Fern
  module Types
    class GetTestInvocationsPageResponseModel < ::Fern::Internal::Types::Model
      field :meta, -> { ::Fern::Types::ListResponseMeta }, optional: true, nullable: false
      field :results, -> { ::Fern::Internal::Types::Array[::Fern::Types::TestInvocationSummaryResponseModel] }, optional: false, nullable: false
      # Cursor for the next page of results
      field :next_cursor, -> { String }, optional: true, nullable: true
      # Whether there are more results available
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
