# frozen_string_literal: true

module Fern
  module Types
    class LanguagePairInfo < ::Fern::Internal::Types::Model
      field :source_language, -> { ::Fern::Types::LanguageInfo }, optional: false, nullable: false
      # The available destination languages for this source language.
      field :destination_languages, -> { ::Fern::Internal::Types::Array[::Fern::Types::LanguageInfo] }, optional: false, nullable: false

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
