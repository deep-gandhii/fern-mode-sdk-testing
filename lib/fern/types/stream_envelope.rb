# frozen_string_literal: true

module Fern
  module Types
    class StreamEnvelope < ::Fern::Internal::Types::Model
      field :conversation_id, -> { String }, optional: false, nullable: false
      field :turn_id, -> { String }, optional: false, nullable: false
      field :created_at_unix_ms, -> { Integer }, optional: false, nullable: false
      field :event, -> { ::Fern::Types::StreamEnvelopeEvent }, optional: false, nullable: false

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
