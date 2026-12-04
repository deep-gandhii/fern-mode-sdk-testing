# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        class CreateTicketRequest < ::Fern::Internal::Types::Model
          field :requester, -> { ::Fern::CustomerSupport::Tickets::Types::CreateTicketRequestRequester }, optional: false, nullable: false
          field :author, -> { ::Fern::CustomerSupport::Tickets::Types::CreateTicketRequestAuthor }, optional: false, nullable: false
          field :subject, -> { String }, optional: false, nullable: false
          field :description, -> { String }, optional: true, nullable: true
          field :priority, -> { ::Fern::Types::TicketPriority }, optional: true, nullable: false
          field :deadline_at_unix_secs, -> { Integer }, optional: true, nullable: true
          field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
          field :assignee, -> { ::Fern::CustomerSupport::Tickets::Types::CreateTicketRequestAssignee }, optional: true, nullable: true
          field :secondary_assignee, -> { ::Fern::CustomerSupport::Tickets::Types::CreateTicketRequestSecondaryAssignee }, optional: true, nullable: true
          field :subscribers, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketSubscriberRequest] }, optional: true, nullable: false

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
  end
end
