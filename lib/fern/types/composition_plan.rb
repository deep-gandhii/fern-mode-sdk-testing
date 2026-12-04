# frozen_string_literal: true

module Fern
  module Types
    # Composition plan for the `music_v2` and `music_v2_5` models. Using this field with any other model will result in an error.
    class CompositionPlan < ::Fern::Internal::Types::Model
      # The chunks that make up the generation.
      field :chunks, -> { ::Fern::Internal::Types::Array[::Fern::Types::CompositionPlanChunksItem] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(chunks, 'chunks', max_items: 30)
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
