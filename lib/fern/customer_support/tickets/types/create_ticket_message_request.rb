# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        class CreateTicketMessageRequest < ::Fern::Internal::Types::Model
          field :ticket_id, -> { String }, optional: false, nullable: false
          field :author, -> { ::Fern::CustomerSupport::Tickets::Types::CreateTicketMessageRequestAuthor }, optional: false, nullable: false
          field :body, -> { String }, optional: false, nullable: false
          field :visibility, -> { ::Fern::Types::TicketEventVisibility }, optional: false, nullable: false
          field :status, -> { ::Fern::Types::TicketStatus }, optional: true, nullable: false

          def validate!
            ::Fern::Validator.validate_string!(body, 'body', min_length: 1)
          end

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
