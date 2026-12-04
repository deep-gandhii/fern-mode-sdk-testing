# frozen_string_literal: true

module Fern
  module Types
    # Each section set here replaces the whole matching section of the policy.
    class AgentPolicyOverrideOutput < ::Fern::Internal::Types::Model
      field :timezone, -> { String }, optional: true, nullable: true
      field :retry_, -> { ::Fern::Types::RetryPolicy }, optional: true, nullable: false, api_name: 'retry'
      field :calling_periods, -> { ::Fern::Internal::Types::Array[::Fern::Types::CallingPeriod] }, optional: true, nullable: true
      # Replaces the inherited date overrides; unset inherits them and an empty list clears them.
      field :date_overrides, -> { ::Fern::Internal::Types::Array[::Fern::Types::DateOverride] }, optional: true, nullable: true
      field :data_collection, -> { ::Fern::Types::DataCollectionConfig }, optional: true, nullable: false
      field :followup_context, -> { ::Fern::Types::FollowupContextPolicy }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(calling_periods, 'calling_periods', min_items: 1)
        ::Fern::Validator.validate_array!(date_overrides, 'date_overrides', max_items: 100)
      end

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
