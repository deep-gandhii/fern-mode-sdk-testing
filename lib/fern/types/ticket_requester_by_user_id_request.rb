# frozen_string_literal: true

module Fern
  module Types
    class TicketRequesterByUserIDRequest < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::TicketRequesterByUserIDRequestType }, optional: true, nullable: false
      field :value, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(value, 'value', min_length: 1)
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
