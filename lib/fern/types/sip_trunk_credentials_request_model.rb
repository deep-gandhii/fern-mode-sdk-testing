# frozen_string_literal: true

module Fern
  module Types
    class SipTrunkCredentialsRequestModel < ::Fern::Internal::Types::Model
      # SIP trunk username
      field :username, -> { String }, optional: false, nullable: false
      # SIP trunk password - if not specified, then remain unchanged
      field :password, -> { String }, optional: true, nullable: true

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
