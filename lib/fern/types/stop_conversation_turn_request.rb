# frozen_string_literal: true

module Fern
  module Types
    class StopConversationTurnRequest < ::Fern::Internal::Types::Model
      # The turn to stop. If you omit it, the endpoint stops the latest turn of the conversation. Send it so that a late stop cannot stop a newer turn.
      field :turn_id, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(turn_id, 'turn_id', max_length: 20, pattern: /^[1-9][0-9]*$/)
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
