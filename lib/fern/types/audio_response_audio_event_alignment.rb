# frozen_string_literal: true

module Fern
  module Types
    # Character-level timing data for the audio chunk, useful for synchronized text display or lip-syncing.
    class AudioResponseAudioEventAlignment < ::Fern::Internal::Types::Model
      field :chars, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :char_start_times_ms, -> { ::Fern::Internal::Types::Array[Integer] }, optional: false, nullable: false
      field :char_durations_ms, -> { ::Fern::Internal::Types::Array[Integer] }, optional: false, nullable: false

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
