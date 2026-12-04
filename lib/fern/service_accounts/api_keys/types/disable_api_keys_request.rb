# frozen_string_literal: true

module Fern
  module ServiceAccounts
    module APIKeys
      module Types
        class DisableAPIKeysRequest < ::Fern::Internal::Types::Model
          field :service_account_user_id, -> { String }, optional: false, nullable: false

          field :api_key_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
