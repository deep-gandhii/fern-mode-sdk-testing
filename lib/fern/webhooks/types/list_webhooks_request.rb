# frozen_string_literal: true

module Fern
  module Webhooks
    module Types
      class ListWebhooksRequest < ::Fern::Internal::Types::Model
        # Whether to include active usages of the webhook, only usable by admins
        field :include_usages, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      end
    end
  end
end
