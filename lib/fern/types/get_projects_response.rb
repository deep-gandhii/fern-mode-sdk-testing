# frozen_string_literal: true

module Fern
  module Types
    class GetProjectsResponse < ::Fern::Internal::Types::Model
      # A list of projects with their metadata.
      field :projects, -> { ::Fern::Internal::Types::Array[::Fern::Types::ProjectResponse] }, optional: false, nullable: false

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
