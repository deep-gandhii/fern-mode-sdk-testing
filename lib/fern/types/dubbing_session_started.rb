# frozen_string_literal: true

module Fern
  module Types
    class DubbingSessionStarted < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::DubbingSessionStartedMessageType }, optional: false, nullable: false
      field :session_id, -> { String }, optional: false, nullable: false
      field :client_session_id, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(session_id, 'session_id', min_length: 1)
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
