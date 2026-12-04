# frozen_string_literal: true

module Fern
  module Types
    module GetPhoneNumbersPageResponseModelPhoneNumbersItem
      extend ::Fern::Internal::Types::Union

      discriminant :provider
      member -> { ::Fern::Types::GetPhoneNumberExotelResponseModel }, key: 'exotel'
      member -> { ::Fern::Types::GetPhoneNumberSipTrunkResponseModel }, key: 'sip_trunk'
      member -> { ::Fern::Types::GetPhoneNumberTwilioResponseModel }, key: 'twilio'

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
