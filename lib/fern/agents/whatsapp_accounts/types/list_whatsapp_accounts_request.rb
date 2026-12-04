# frozen_string_literal: true

module Fern
  module Agents
    module WhatsappAccounts
      module Types
        class ListWhatsappAccountsRequest < ::Fern::Internal::Types::Model
          # Filter by assigned agent ID
          field :agent_id, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
