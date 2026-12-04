# frozen_string_literal: true

module Fern
  module Types
    class DubbingQueueOverflowError < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::DubbingQueueOverflowErrorMessageType }, optional: false, nullable: false
      field :error, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(error, 'error', min_length: 1)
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
