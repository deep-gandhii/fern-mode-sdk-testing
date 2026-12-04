# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        class UpdateTicketRequest < ::Fern::Internal::Types::Model
          field :ticket_id, -> { String }, optional: false, nullable: false
          field :subject, -> { String }, optional: true, nullable: true
          field :status, -> { ::Fern::Types::TicketStatus }, optional: true, nullable: false
          field :priority, -> { ::Fern::Types::TicketPriority }, optional: true, nullable: false
          field :deadline_at_unix_secs, -> { Integer }, optional: true, nullable: true
          field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
          field :assignee, -> { ::Fern::CustomerSupport::Tickets::Types::UpdateTicketRequestAssignee }, optional: true, nullable: true
          field :secondary_assignee, -> { ::Fern::CustomerSupport::Tickets::Types::UpdateTicketRequestSecondaryAssignee }, optional: true, nullable: true
          field :subscribers, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketSubscriberRequest] }, optional: true, nullable: true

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
