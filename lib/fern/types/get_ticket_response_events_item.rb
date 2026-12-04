# frozen_string_literal: true

module Fern
  module Types
    module GetTicketResponseEventsItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::TicketAssigneeChangedEventResponse }, key: 'assignee_changed'
      member -> { ::Fern::Types::TicketDeadlineChangedEventResponse }, key: 'deadline_changed'
      member -> { ::Fern::Types::TicketMessageEventResponse }, key: 'message'
      member -> { ::Fern::Types::TicketPriorityChangedEventResponse }, key: 'priority_changed'
      member -> { ::Fern::Types::TicketSecondaryAssigneeChangedEventResponse }, key: 'secondary_assignee_changed'
      member -> { ::Fern::Types::TicketStatusChangedEventResponse }, key: 'status_changed'
      member -> { ::Fern::Types::TicketSubjectChangedEventResponse }, key: 'subject_changed'
      member -> { ::Fern::Types::TicketSubscribersChangedEventResponse }, key: 'subscribers_changed'
      member -> { ::Fern::Types::TicketTagIDsChangedEventResponse }, key: 'tag_ids_changed'
      member -> { ::Fern::Types::TicketCreatedEventResponse }, key: 'ticket_created'
      member -> { ::Fern::Types::TicketDeletedEventResponse }, key: 'ticket_deleted'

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
