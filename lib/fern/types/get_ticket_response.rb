# frozen_string_literal: true

module Fern
  module Types
    class GetTicketResponse < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :subject, -> { String }, optional: false, nullable: false
      field :description, -> { String }, optional: false, nullable: true
      field :status, -> { ::Fern::Types::TicketStatus }, optional: false, nullable: false
      field :priority, -> { ::Fern::Types::TicketPriority }, optional: false, nullable: false
      field :requester, -> { ::Fern::Types::TicketRequesterResponse }, optional: false, nullable: false
      field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :assignee, -> { ::Fern::Types::GetTicketResponseAssignee }, optional: false, nullable: true
      field :secondary_assignee, -> { ::Fern::Types::GetTicketResponseSecondaryAssignee }, optional: false, nullable: true
      field :subscribers, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketSubscriberResponse] }, optional: false, nullable: false
      field :sla, -> { ::Fern::Types::TicketSLASummaryResponse }, optional: false, nullable: false
      field :deadline_at_unix_secs, -> { Integer }, optional: false, nullable: true
      field :created_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :updated_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :events, -> { ::Fern::Internal::Types::Array[::Fern::Types::GetTicketResponseEventsItem] }, optional: false, nullable: false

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
