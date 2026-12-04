# frozen_string_literal: true

module Fern
  module Types
    # Multipart response structure with JSON metadata and binary audio
    class MultipartMusicResponse < ::Fern::Internal::Types::Model
      # Response model for structured music generation endpoint
      field :metadata, -> { ::Fern::Types::DetailedMusicResponse }, optional: false, nullable: false
      # Binary audio data in the requested format
      field :audio, -> { String }, optional: false, nullable: false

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
