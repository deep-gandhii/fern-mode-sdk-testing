# frozen_string_literal: true

module Fern
  module Reception
    module Subscriptions
      module Types
        class UnassignSubscriptionsRequest < ::Fern::Internal::Types::Model
          # ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.
          field :workspace_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
