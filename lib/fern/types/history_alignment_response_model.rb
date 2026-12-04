# frozen_string_literal: true

module Fern
  module Types
    class HistoryAlignmentResponseModel < ::Fern::Internal::Types::Model
      # The characters in the alignment.
      field :characters, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The start times of the characters in seconds.
      field :character_start_times_seconds, -> { ::Fern::Internal::Types::Array[Float] }, optional: false, nullable: false
      # The end times of the characters in seconds.
      field :character_end_times_seconds, -> { ::Fern::Internal::Types::Array[Float] }, optional: false, nullable: false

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
