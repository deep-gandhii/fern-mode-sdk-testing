# frozen_string_literal: true

module Fern
  module Types
    class SpeakerTrack < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :media_ref, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: false
      field :speaker_name, -> { String }, optional: false, nullable: false
      field :voices, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: false, nullable: false
      field :segments, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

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
