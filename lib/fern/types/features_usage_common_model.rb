# frozen_string_literal: true

module Fern
  module Types
    class FeaturesUsageCommonModel < ::Fern::Internal::Types::Model
      field :language_detection, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :transfer_to_agent, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :transfer_to_number, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :multivoice, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :dtmf_tones, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :external_mcp_servers, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :pii_zrm_workspace, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :pii_zrm_agent, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :tool_dynamic_variable_updates, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :is_livekit, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :voicemail_detection, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :dtmf_input, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :workflow, -> { ::Fern::Types::WorkflowFeaturesUsageCommonModel }, optional: true, nullable: false
      field :agent_testing, -> { ::Fern::Types::TestsFeatureUsageCommonModel }, optional: true, nullable: false
      field :versioning, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :file_input, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :freeform_procedure, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false
      field :structured_procedure, -> { ::Fern::Types::FeatureStatusCommonModel }, optional: true, nullable: false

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
