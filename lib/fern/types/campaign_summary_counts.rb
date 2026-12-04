# frozen_string_literal: true

module Fern
  module Types
    class CampaignSummaryCounts < ::Fern::Internal::Types::Model
      field :leads, -> { Integer }, optional: false, nullable: false
      # Leads that won't be called again.
      field :terminal_leads, -> { Integer }, optional: false, nullable: false
      # Attention items not yet resolved.
      field :open_attention, -> { Integer }, optional: false, nullable: false
      # How many messages reached each stage; set when getting one message campaign.
      field :delivery, -> { ::Fern::Types::RecipientDeliveryCounts }, optional: true, nullable: true

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
