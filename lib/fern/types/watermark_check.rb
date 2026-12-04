# frozen_string_literal: true

module Fern
  module Types
    class WatermarkCheck < ::Fern::Internal::Types::Model
      # True when an ElevenLabs watermark was found.
      field :is_detected, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Matched generation record. Null when none matched.
      field :details, -> { ::Fern::Types::WatermarkDetails }, optional: false, nullable: true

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
