# frozen_string_literal: true

module Fern
  module Agents
    module OutboundCampaigns
      module Leads
        module Types
          class DeleteLeadsRequest < ::Fern::Internal::Types::Model
            field :campaign_id, -> { String }, optional: false, nullable: false

            field :lead_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
