# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        class DeleteTicketsRequest < ::Fern::Internal::Types::Model
          field :ticket_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
