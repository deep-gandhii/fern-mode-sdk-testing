# frozen_string_literal: true

module Fern
  module Types
    module ConversationHistoryMetadataCommonModelPhoneCall
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ConversationHistoryExotelPhoneCallModel }, key: 'exotel'
      member -> { ::Fern::Types::ConversationHistorySipTrunkingPhoneCallModel }, key: 'sip_trunking'
      member -> { ::Fern::Types::ConversationHistoryTwilioPhoneCallModel }, key: 'twilio'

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
