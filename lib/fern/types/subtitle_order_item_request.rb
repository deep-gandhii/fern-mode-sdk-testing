# frozen_string_literal: true

module Fern
  module Types
    class SubtitleOrderItemRequest < ::Fern::Internal::Types::Model
      # The type of order item.
      field :kind, -> { ::Fern::Types::SubtitleOrderItemRequestKind }, optional: true, nullable: false
      # The IDs of the uploaded media files to generate subtitles for.
      field :media_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # The language code of the source media (e.g. 'en', 'es').
      field :source_language, -> { String }, optional: false, nullable: false
      # List of target language codes. Subtitles will be generated for each media file in each destination language.
      field :destination_languages, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :cue_options, -> { ::Fern::Types::CueOptionsRequest }, optional: true, nullable: false
      # Whether subtitles should use SDH format, which includes descriptions for deaf and hard-of-hearing viewers.
      field :sdh, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Optional free-text instructions for the subtitling team.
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
