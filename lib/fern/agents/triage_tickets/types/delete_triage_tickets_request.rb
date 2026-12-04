# frozen_string_literal: true

module Fern
  module Agents
    module TriageTickets
      module Types
        class DeleteTriageTicketsRequest < ::Fern::Internal::Types::Model
          field :agentqa_ticket_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
