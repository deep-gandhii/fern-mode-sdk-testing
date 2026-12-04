# frozen_string_literal: true

module Fern
  module SpeechEngine
    module Types
      class ListSpeechEngineRequest < ::Fern::Internal::Types::Model
        # How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.
        field :page_size, -> { Integer }, optional: true, nullable: true

        # Search term to filter Speech Engines by name
        field :search, -> { String }, optional: true, nullable: true

        # The direction to sort the results
        field :sort_direction, -> { ::Fern::Types::SortDirection }, optional: true, nullable: true

        # The field to sort the results by
        field :sort_by, -> { ::Fern::Types::AgentSortBy }, optional: true, nullable: true

        # Used for fetching next page. Cursor is returned in the response.
        field :cursor, -> { String }, optional: true, nullable: true
      end
    end
  end
end
