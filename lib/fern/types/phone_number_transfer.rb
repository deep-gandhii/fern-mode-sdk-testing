# frozen_string_literal: true

module Fern
  module Types
    class PhoneNumberTransfer < ::Fern::Internal::Types::Model
      # Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference.
      field :custom_sip_headers, -> { ::Fern::Internal::Types::Array[::Fern::Types::PhoneNumberTransferCustomSipHeadersItem] }, optional: true, nullable: false
      field :transfer_destination, -> { ::Fern::Types::PhoneNumberTransferTransferDestination }, optional: false, nullable: false
      field :transfer_type, -> { ::Fern::Types::TransferTypeEnum }, optional: true, nullable: false
      # When True, a ringing tone is played on the original call leg while a SIP REFER transfer completes. The tone is carried over RTP to the SIP peer executing the REFER, so disable this if the receiving system (e.g. an SBC or contact center) should not hear it. When disabled the caller hears silence until the transfer completes. SIP REFER transfers only.
      field :sip_refer_play_dialtone, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # User-to-User Information (RFC 7433) to attach to SIP REFER transfers. Carries call context such as CRM identifiers or escalation reason across the transfer boundary.
      field :uui, -> { ::Fern::Types::UuiTransferConfig }, optional: true, nullable: true
      # DTMF digits to send after call connects (e.g., 'ww1234' for extension). Can be either a static value or a dynamic variable reference. Use 'w' for 0.5s pause. Only supported for Twilio transfers.
      field :post_dial_digits, -> { ::Fern::Types::PhoneNumberTransferPostDialDigits }, optional: true, nullable: true
      field :phone_number, -> { String }, optional: true, nullable: true
      field :condition, -> { String }, optional: false, nullable: false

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
