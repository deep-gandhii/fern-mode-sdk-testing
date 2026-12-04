# frozen_string_literal: true

module Fern
  module Types
    class KeytermsUpdateRejected < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::KeytermsUpdateRejectedMessageType }, optional: true, nullable: false
      field :reason, -> { ::Fern::Types::KeytermsUpdateRejectedReason }, optional: false, nullable: false
      field :detail, -> { String }, optional: false, nullable: false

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
