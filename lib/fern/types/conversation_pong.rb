# frozen_string_literal: true

module Fern
  module Types
    class ConversationPong < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ConversationPongType }, optional: true, nullable: false
      # ID of the ping event this pong responds to.
      field :event_id, -> { Integer }, optional: false, nullable: false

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
