# frozen_string_literal: true

module Fern
  module Types
    class AudioOutputMulti < ::Fern::Internal::Types::Model
      field :audio, -> { String }, optional: false, nullable: false
      field :is_final, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :normalized_alignment, -> { ::Fern::Types::AudioOutputMultiNormalizedAlignment }, optional: true, nullable: false
      field :alignment, -> { ::Fern::Types::AudioOutputMultiAlignment }, optional: true, nullable: false
      field :context_id, -> { String }, optional: true, nullable: false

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
