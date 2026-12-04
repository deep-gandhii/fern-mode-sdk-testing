# frozen_string_literal: true

module Fern
  module ServiceAccounts
    module APIKeys
      module Types
        class ListAPIKeysRequest < ::Fern::Internal::Types::Model
          field :service_account_user_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
