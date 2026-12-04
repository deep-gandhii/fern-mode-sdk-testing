# frozen_string_literal: true

module Fern
  module Types
    class ProjectMutedTracksResponseModel < ::Fern::Internal::Types::Model
      # List of chapter IDs that have muted tracks.
      field :chapter_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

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
