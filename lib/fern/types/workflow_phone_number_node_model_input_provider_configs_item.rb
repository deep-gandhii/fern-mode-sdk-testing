# frozen_string_literal: true

module Fern
  module Types
    module WorkflowPhoneNumberNodeModelInputProviderConfigsItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ExotelTransferInput }, key: 'exotel'
      member -> { ::Fern::Types::SipTransferInput }, key: 'sip_trunk'
      member -> { ::Fern::Types::TwilioTransferInput }, key: 'twilio'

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
