# frozen_string_literal: true

module Fern
  module Types
    class SipColdConferenceTransferConfigOutput < ::Fern::Internal::Types::Model
      # Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference.
      field :custom_sip_headers, -> { ::Fern::Internal::Types::Array[::Fern::Types::SipColdConferenceTransferConfigOutputCustomSipHeadersItem] }, optional: false, nullable: false
      field :transfer_destination, -> { ::Fern::Types::SipColdConferenceTransferConfigOutputTransferDestination }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::SipColdConferenceTransferConfigOutputType }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(custom_sip_headers, 'custom_sip_headers', max_items: 20)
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
