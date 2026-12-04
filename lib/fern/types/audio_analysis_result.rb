# frozen_string_literal: true

module Fern
  module Types
    class AudioAnalysisResult < ::Fern::Internal::Types::Model
      field :title, -> { String }, optional: false, nullable: false
      field :description, -> { String }, optional: false, nullable: false
      field :content_type, -> { String }, optional: true, nullable: true
      field :overall_pacing, -> { String }, optional: true, nullable: true
      field :segments, -> { ::Fern::Internal::Types::Array[::Fern::Types::AudioSegment] }, optional: true, nullable: false
      field :key_moments, -> { ::Fern::Internal::Types::Array[::Fern::Types::AudioKeyMoment] }, optional: true, nullable: false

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
