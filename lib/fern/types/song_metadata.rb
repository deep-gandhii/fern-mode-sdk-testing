# frozen_string_literal: true

module Fern
  module Types
    class SongMetadata < ::Fern::Internal::Types::Model
      # The title of the song
      field :title, -> { String }, optional: false, nullable: true
      # The description of the song
      field :description, -> { String }, optional: false, nullable: true
      # The genres of the song
      field :genres, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The languages of the song
      field :languages, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # Whether the song is explicit
      field :is_explicit, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: true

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
