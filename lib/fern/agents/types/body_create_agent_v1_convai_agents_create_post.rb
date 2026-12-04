# frozen_string_literal: true

module Fern
  module Agents
    module Types
      class BodyCreateAgentV1ConvaiAgentsCreatePost < ::Fern::Internal::Types::Model
        # Deprecated: all agents are versioned. This parameter is ignored.
        field :enable_versioning, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
        field :conversation_config, -> { ::Fern::Types::ConversationalConfig }, optional: false, nullable: false
        # Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.
        field :platform_settings, -> { ::Fern::Types::AgentPlatformSettingsRequestModel }, optional: true, nullable: true
        field :workflow, -> { ::Fern::Types::AgentWorkflowRequestModel }, optional: true, nullable: false
        # A name to make the agent easier to find
        field :name, -> { String }, optional: true, nullable: true
        # Tags to help classify and filter the agent
        field :tags, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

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
end
