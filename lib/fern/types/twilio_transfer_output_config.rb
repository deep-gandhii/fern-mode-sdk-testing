# frozen_string_literal: true

module Fern
  module Types
    module TwilioTransferOutputConfig
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::TwilioColdBlindTransferConfigOutput }, key: 'twilio_cold_blind_transfer'
      member -> { ::Fern::Types::TwilioWarmConferenceTransferConfigOutput }, key: 'twilio_warm_conference_transfer'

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
