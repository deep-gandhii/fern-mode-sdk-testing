# frozen_string_literal: true

module Fern
  module Types
    class SubmitCampaignResponse < ::Fern::Internal::Types::Model
      field :campaign, -> { ::Fern::Types::CampaignResponse }, optional: false, nullable: false
      # False when the request repeated an earlier one and returned its campaign.
      field :created, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether calling starts right away rather than at the next calling window.
      field :within_calling_window, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
