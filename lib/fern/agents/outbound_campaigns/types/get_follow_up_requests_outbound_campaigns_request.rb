# frozen_string_literal: true

module Fern
  module Agents
    module OutboundCampaigns
      module Types
        class GetFollowUpRequestsOutboundCampaignsRequest < ::Fern::Internal::Types::Model
          field :campaign_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
