# frozen_string_literal: true

module Fern
  module Types
    class SongSourceContext < ::Fern::Internal::Types::Model
      field :source_type, -> { ::Fern::Types::SongSourceContextSourceType }, optional: true, nullable: false
      field :song_id, -> { String }, optional: false, nullable: false
      field :chat_id, -> { String }, optional: true, nullable: true
      field :title, -> { String }, optional: true, nullable: true
      field :description, -> { String }, optional: true, nullable: true
      field :genres, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :languages, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :is_explicit, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :bpm, -> { Integer }, optional: true, nullable: true
      field :generation_settings, -> { Object }, optional: true, nullable: true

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
