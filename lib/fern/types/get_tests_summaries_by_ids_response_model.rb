# frozen_string_literal: true

module Fern
  module Types
    class GetTestsSummariesByIDsResponseModel < ::Fern::Internal::Types::Model
      # Dictionary mapping test IDs to their summary information
      field :tests, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::UnitTestSummaryResponseModel] }, optional: false, nullable: false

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
