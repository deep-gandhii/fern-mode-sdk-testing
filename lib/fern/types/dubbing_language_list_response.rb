# frozen_string_literal: true

module Fern
  module Types
    class DubbingLanguageListResponse < ::Fern::Internal::Types::Model
      # The page of language targets for the project.
      field :languages, -> { ::Fern::Internal::Types::Array[::Fern::Types::DubbingLanguageResponse] }, optional: false, nullable: false
      # Opaque cursor to pass back as `cursor` for the next page, or null when there are no more results.
      field :next_cursor, -> { String }, optional: true, nullable: true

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
