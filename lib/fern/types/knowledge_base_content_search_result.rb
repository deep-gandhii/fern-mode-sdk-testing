# frozen_string_literal: true

module Fern
  module Types
    class KnowledgeBaseContentSearchResult < ::Fern::Internal::Types::Model
      field :document, -> { ::Fern::Types::KnowledgeBaseContentSearchResultDocument }, optional: false, nullable: false
      field :search_snippet, -> { ::Fern::Internal::Types::Array[::Fern::Types::SearchHighlightSegment] }, optional: true, nullable: true
      field :score, -> { Float }, optional: false, nullable: false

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
