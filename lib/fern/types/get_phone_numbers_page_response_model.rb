# frozen_string_literal: true

module Fern
  module Types
    class GetPhoneNumbersPageResponseModel < ::Fern::Internal::Types::Model
      # The phone numbers on this page
      field :phone_numbers, -> { ::Fern::Internal::Types::Array[::Fern::Types::GetPhoneNumbersPageResponseModelPhoneNumbersItem] }, optional: false, nullable: false
      # Pass this value as `cursor` to fetch the next page. Null when there are no more results.
      field :next_cursor, -> { String }, optional: true, nullable: true
      # Whether there are more results available
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
