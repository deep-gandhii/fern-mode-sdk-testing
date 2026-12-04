# frozen_string_literal: true

module Fern
  module Agents
    module OutboundCampaigns
      module Attention
        module Types
          class ListAttentionRequest < ::Fern::Internal::Types::Model
            # Only this campaign's items.
            field :campaign_id, -> { String }, optional: true, nullable: true

            # Include items that are already resolved.
            field :include_resolved, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

            # How many items to return at most.
            field :page_size, -> { Integer }, optional: true, nullable: true

            # Used for fetching next page. Cursor is returned in the response.
            field :cursor, -> { String }, optional: true, nullable: true
          end
        end
      end
    end
  end
end
