# frozen_string_literal: true

module Fern
  module Agents
    module Tools
      module Types
        class ListToolsRequest < ::Fern::Internal::Types::Model
          # If specified, the endpoint returns only tools whose names start with this string.
          field :search, -> { String }, optional: true, nullable: true

          # How many documents to return at maximum. Can not exceed 100, defaults to 30.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.
          field :show_only_owned_documents, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

          # Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.
          field :created_by_user_id, -> { String }, optional: true, nullable: true

          # If present, the endpoint will return only tools of the given types.
          field :types, -> { ::Fern::Internal::Types::Array[::Fern::Types::ToolTypeFilter] }, optional: true, nullable: true

          # The direction to sort the results
          field :sort_direction, -> { ::Fern::Types::SortDirection }, optional: true, nullable: true

          # The field to sort the results by
          field :sort_by, -> { ::Fern::Types::ToolSortBy }, optional: true, nullable: true

          # Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.
          field :used_by_agent_id, -> { String }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
