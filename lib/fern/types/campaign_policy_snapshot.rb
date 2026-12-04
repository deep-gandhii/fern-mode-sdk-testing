# frozen_string_literal: true

module Fern
  module Types
    # The policy the campaign took when it was created, laid out like a submitted `policy`.
    class CampaignPolicySnapshot < ::Fern::Internal::Types::Model
      field :timezone, -> { String }, optional: false, nullable: false
      field :retry_, -> { ::Fern::Types::RetryPolicy }, optional: false, nullable: false, api_name: 'retry'
      field :calling_periods, -> { ::Fern::Internal::Types::Array[::Fern::Types::CallingPeriodPolicy] }, optional: false, nullable: false
      field :date_overrides, -> { ::Fern::Internal::Types::Array[::Fern::Types::DateOverridePolicy] }, optional: true, nullable: false
      field :data_collection, -> { ::Fern::Types::DataCollectionPolicy }, optional: false, nullable: false
      # Which `campaign__` dynamic variables follow-up calls get.
      field :followup_context, -> { ::Fern::Types::FollowupContextPolicy }, optional: false, nullable: false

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
