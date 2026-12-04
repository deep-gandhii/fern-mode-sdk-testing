# frozen_string_literal: true

module Fern
  module Types
    # A failed media generation and why it failed.
    class MediaGenerationFailedResponse < ::Fern::Internal::Types::Model
      # The unique identifier of the generation.
      field :id, -> { String }, optional: false, nullable: false
      # The lifecycle status of the generation.
      field :status, -> { ::Fern::Types::MediaGenerationFailedResponseStatus }, optional: false, nullable: false
      # The category of failure.
      field :failure_reason, -> { ::Fern::Types::MediaGenerationFailedResponseFailureReason }, optional: false, nullable: false
      # A human-readable description of the failure. Failed generations are not charged.
      field :error_message, -> { String }, optional: false, nullable: false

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
