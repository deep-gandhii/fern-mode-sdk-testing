# frozen_string_literal: true

module Fern
  module Agents
    module WhatsappAccounts
      module Types
        class GetWhatsappAccountsRequest < ::Fern::Internal::Types::Model
          field :phone_number_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
