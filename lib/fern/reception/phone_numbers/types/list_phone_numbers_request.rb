# frozen_string_literal: true

module Fern
  module Reception
    module PhoneNumbers
      module Types
        class ListPhoneNumbersRequest < ::Fern::Internal::Types::Model
          # The customer workspace a reseller's API key acts on.
          field :xi_workspace_id, -> { String }, optional: false, nullable: false, api_name: 'xi-workspace-id'
        end
      end
    end
  end
end
