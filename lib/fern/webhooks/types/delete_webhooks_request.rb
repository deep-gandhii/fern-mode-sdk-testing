# frozen_string_literal: true

module Fern
  module Webhooks
    module Types
      class DeleteWebhooksRequest < ::Fern::Internal::Types::Model
        # The unique ID for the webhook
        field :webhook_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
