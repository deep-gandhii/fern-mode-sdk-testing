# frozen_string_literal: true

module Fern
  module CustomerSupport
    module SLAPolicies
      module Types
        class ListSLAPoliciesRequest < ::Fern::Internal::Types::Model
          # Whether to include archived SLA policies.
          field :include_archived, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

          # Number of ticket SLA policies to return.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
