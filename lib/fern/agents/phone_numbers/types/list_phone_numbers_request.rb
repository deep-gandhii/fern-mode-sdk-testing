# frozen_string_literal: true

module Fern
  module Agents
    module PhoneNumbers
      module Types
        class ListPhoneNumbersRequest < ::Fern::Internal::Types::Model
          # Filter by telephony provider
          field :provider, -> { ::Fern::Types::TelephonyProvider }, optional: true, nullable: true

          # Filter by assigned agent ID
          field :agent_id, -> { String }, optional: true, nullable: true

          # Filter by assigned branch ID
          field :branch_id, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
