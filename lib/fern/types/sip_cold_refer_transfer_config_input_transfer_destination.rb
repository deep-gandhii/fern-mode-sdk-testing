# frozen_string_literal: true

module Fern
  module Types
    module SipColdReferTransferConfigInputTransferDestination
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::PhoneDestinationInput }, key: 'phone'
      member -> { ::Fern::Types::PhoneDynamicVariableDestinationInput }, key: 'phone_dynamic_variable'
      member -> { ::Fern::Types::SipURIDestinationInput }, key: 'sip_uri'
      member -> { ::Fern::Types::SipURIDynamicVariableDestinationInput }, key: 'sip_uri_dynamic_variable'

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
