# frozen_string_literal: true

module Fern
  module Types
    class DubbingTranscriptUtterance < ::Fern::Internal::Types::Model
      field :text, -> { String }, optional: true, nullable: false
      field :speaker_id, -> { String }, optional: true, nullable: false
      field :start_s, -> { Float }, optional: true, nullable: false
      field :end_s, -> { Float }, optional: true, nullable: false
      field :words, -> { ::Fern::Internal::Types::Array[::Fern::Types::DubbingTranscriptWord] }, optional: true, nullable: false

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
