# frozen_string_literal: true

module Fern
  module Types
    class GetPhoneNumberSipTrunkResponseModel < ::Fern::Internal::Types::Model
      # Phone number
      field :phone_number, -> { String }, optional: false, nullable: false
      # Label for the phone number
      field :label, -> { String }, optional: false, nullable: false
      # This field is deprecated and will be removed in the future. Whether this phone number supports inbound calls
      field :supports_inbound, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # This field is deprecated and will be removed in the future. Whether this phone number supports outbound calls
      field :supports_outbound, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The ID of the phone number
      field :phone_number_id, -> { String }, optional: false, nullable: false
      # The agent that is assigned to the phone number
      field :assigned_agent, -> { ::Fern::Types::PhoneNumberAgentInfo }, optional: true, nullable: false
      # Phone provider
      field :provider, -> { ::Fern::Types::GetPhoneNumberSipTrunkResponseModelProvider }, optional: true, nullable: false
      field :provider_config, -> { ::Fern::Types::GetPhoneNumberOutboundSipTrunkConfigResponseModel }, optional: true, nullable: true
      # Configuration of the Outbound SIP trunk - if configured.
      field :outbound_trunk, -> { ::Fern::Types::GetPhoneNumberOutboundSipTrunkConfigResponseModel }, optional: true, nullable: false
      # Configuration of the Inbound SIP trunk - if configured.
      field :inbound_trunk, -> { ::Fern::Types::GetPhoneNumberInboundSipTrunkConfigResponseModel }, optional: true, nullable: true
      field :livekit_stack, -> { ::Fern::Types::LivekitStackType }, optional: false, nullable: false
      # Whether to store SIP messages for this phone number.
      field :store_sip_messages, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
