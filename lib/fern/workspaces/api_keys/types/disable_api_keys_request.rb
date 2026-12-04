# frozen_string_literal: true

module Fern
  module Workspaces
    module APIKeys
      module Types
        class DisableAPIKeysRequest < ::Fern::Internal::Types::Model
          # Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.
          field :api_key_name, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
