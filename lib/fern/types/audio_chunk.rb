# frozen_string_literal: true

module Fern
  module Types
    class AudioChunk < ::Fern::Internal::Types::Model
      field :audio, -> { String }, optional: true, nullable: false
      field :alignment, -> { ::Fern::Types::AudioChunkAlignment }, optional: true, nullable: false
      field :normalized_alignment, -> { ::Fern::Types::AudioChunkNormalizedAlignment }, optional: true, nullable: false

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
