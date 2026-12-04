# frozen_string_literal: true

module Fern
  module Types
    class PhoneChannelConfigOutput < ::Fern::Internal::Types::Model
      field :channel, -> { ::Fern::Types::PhoneChannelConfigOutputChannel }, optional: true, nullable: false
      # The phone number to call from.
      field :agent_phone_number_id, -> { String }, optional: false, nullable: false
      field :mode_config, -> { ::Fern::Types::PhoneVoiceConfigOutput }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(agent_phone_number_id, 'agent_phone_number_id', min_length: 1, max_length: 256)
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
