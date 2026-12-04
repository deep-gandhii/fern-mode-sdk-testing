# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        class ListTicketsRequest < ::Fern::Internal::Types::Model
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true

          field :search, -> { String }, optional: true, nullable: true

          field :status, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketStatus] }, optional: true, nullable: true

          field :priority, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketPriority] }, optional: true, nullable: true

          field :sla_status, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketSLAStatus] }, optional: true, nullable: true

          field :deadline_status, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketDeadlineStatus] }, optional: true, nullable: true

          field :requester_user_id, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

          field :assignee_id, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

          # Only return tickets with any of these tag IDs.
          field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

          field :unassigned, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

          # The field to sort the results by
          field :sort_by, -> { ::Fern::Types::TicketSortBy }, optional: true, nullable: true

          # The direction to sort the results
          field :sort_direction, -> { ::Fern::Types::SortDirection }, optional: true, nullable: true
        end
      end
    end
  end
end
