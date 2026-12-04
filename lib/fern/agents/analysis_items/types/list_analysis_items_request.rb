# frozen_string_literal: true

module Fern
  module Agents
    module AnalysisItems
      module Types
        class ListAnalysisItemsRequest < ::Fern::Internal::Types::Model
          # If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.
          field :search, -> { String }, optional: true, nullable: true

          # How many documents to return at maximum. Can not exceed 100, defaults to 30.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # If specified, only analysis items of this kind are returned.
          field :kind, -> { ::Fern::Types::AnalysisItemKind }, optional: true, nullable: true

          # If specified, only analysis items with these IDs are returned.
          field :analysis_item_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

          # Filter by creator user ID. Use '@me' to refer to the authenticated user.
          field :created_by_user_id, -> { String }, optional: true, nullable: true

          # The direction to sort the results
          field :sort_direction, -> { ::Fern::Types::SortDirection }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
