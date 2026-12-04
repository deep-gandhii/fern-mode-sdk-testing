# frozen_string_literal: true

module Fern
  module Types
    class TranscriptionOrderItemRequest < ::Fern::Internal::Types::Model
      # The type of order item.
      field :kind, -> { ::Fern::Types::TranscriptionOrderItemRequestKind }, optional: true, nullable: false
      # The IDs of the uploaded media files to transcribe.
      field :media_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The language code of the source media (e.g. 'en', 'es').
      field :source_language, -> { String }, optional: false, nullable: false
      # Whether to transcribe every word exactly, including filler words.
      field :verbatim, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Optional free-text instructions for the transcription team.
      field :instructions, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_array!(media_ids, 'media_ids', max_items: 50)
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
