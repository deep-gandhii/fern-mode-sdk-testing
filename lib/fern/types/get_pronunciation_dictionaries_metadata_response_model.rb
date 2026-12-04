# frozen_string_literal: true

module Fern
  module Types
    class GetPronunciationDictionariesMetadataResponseModel < ::Fern::Internal::Types::Model
      # A list of pronunciation dictionaries and their metadata.
      field :pronunciation_dictionaries, -> { ::Fern::Internal::Types::Array[::Fern::Types::GetPronunciationDictionaryMetadataResponse] }, optional: false, nullable: false
      # The next cursor to use for pagination.
      field :next_cursor, -> { String }, optional: true, nullable: true
      # Whether there are more pronunciation dictionaries to fetch.
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
