# frozen_string_literal: true

module Fern
  module Types
    class AdhocAgentConfigOverrideForTestRequestModel < ::Fern::Internal::Types::Model
      field :conversation_config, -> { ::Fern::Types::ConversationalConfig }, optional: true, nullable: false
      field :platform_settings, -> { ::Fern::Types::AgentPlatformSettingsRequestModel }, optional: true, nullable: false
      # A workflow to run instead of the agent's. It replaces the agent's workflow whole.
      field :workflow, -> { ::Fern::Types::AgentWorkflowRequestModel }, optional: true, nullable: false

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
