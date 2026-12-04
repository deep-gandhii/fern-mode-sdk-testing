# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tags
      module Types
        class ListTagsRequest < ::Fern::Internal::Types::Model
          # Only return ticket tags with these IDs.
          field :ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

          # Whether to include archived ticket tags.
          field :include_archived, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

          # Number of ticket tags to return.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
