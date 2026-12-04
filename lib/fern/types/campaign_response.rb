# frozen_string_literal: true

module Fern
  module Types
    class CampaignResponse < ::Fern::Internal::Types::Model
      field :campaign_id, -> { String }, optional: false, nullable: false
      # The campaign's name.
      field :call_name, -> { String }, optional: false, nullable: false
      field :agent_id, -> { String }, optional: false, nullable: false
      field :channel_config, -> { ::Fern::Types::CampaignResponseChannelConfig }, optional: false, nullable: false
      field :status, -> { ::Fern::Types::CampaignStatus }, optional: false, nullable: false
      # The policy the campaign took when it was created, laid out like a submitted `policy`.
      field :policy, -> { ::Fern::Types::CampaignPolicySnapshot }, optional: false, nullable: false
      field :variant, -> { ::Fern::Types::CampaignVariant }, optional: false, nullable: false
      # Whether the campaign was created in the app or through the API.
      field :source, -> { ::Fern::Types::CampaignSource }, optional: false, nullable: true
      field :created_at_unix, -> { Integer }, optional: false, nullable: false
      # When the campaign starts calling; unset to start once created.
      field :scheduled_time_unix, -> { Integer }, optional: false, nullable: true
      field :updated_at_unix, -> { Integer }, optional: false, nullable: false
      # The agent branch the campaign calls with.
      field :branch_id, -> { String }, optional: false, nullable: true
      # The environment the agent's environment variables resolve in.
      field :environment, -> { String }, optional: false, nullable: true
      # The most calls the campaign places at once.
      field :target_concurrency_limit, -> { Integer }, optional: false, nullable: true
      field :channel, -> { ::Fern::Types::OutboundChannel }, optional: false, nullable: false
      field :mode, -> { ::Fern::Types::OutboundMode }, optional: false, nullable: false
      field :counts, -> { ::Fern::Types::CampaignSummaryCounts }, optional: false, nullable: false
      field :agent_name, -> { String }, optional: false, nullable: false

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
