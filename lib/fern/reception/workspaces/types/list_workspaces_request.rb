# frozen_string_literal: true

module Fern
  module Reception
    module Workspaces
      module Types
        class ListWorkspacesRequest < ::Fern::Internal::Types::Model
          # Pagination cursor from previous response
          field :cursor, -> { String }, optional: true, nullable: true

          # Number of workspaces per page
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Case-insensitive substring of the business name
          field :search, -> { String }, optional: true, nullable: true

          # Order of the workspaces, newest first by default
          field :sort, -> { ::Fern::Types::ResellerWorkspaceSort }, optional: true, nullable: true
        end
      end
    end
  end
end
