# frozen_string_literal: true

module Fern
  module Agents
    module Branches
      module Types
        class BodyCreateANewBranchV1ConvaiAgentsAgentIDBranchesPost < ::Fern::Internal::Types::Model
          # The id of an agent. This is returned on agent creation.
          field :agent_id, -> { String }, optional: false, nullable: false
          # ID of the version to branch from
          field :parent_version_id, -> { String }, optional: false, nullable: false
          # Name of the branch. It is unique within the agent.
          field :name, -> { String }, optional: false, nullable: false
          # Description for the branch
          field :description, -> { String }, optional: false, nullable: false
          # Changes to apply to conversation config
          field :conversation_config, -> { Object }, optional: true, nullable: true
          # Changes to apply to platform settings
          field :platform_settings, -> { Object }, optional: true, nullable: true
          # Updated workflow definition
          field :workflow, -> { ::Fern::Types::AgentWorkflowRequestModel }, optional: true, nullable: false
          # When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.
          field :include_draft, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

          def validate!
            ::Fern::Validator.validate_string!(name, 'name', max_length: 140)
            ::Fern::Validator.validate_string!(description, 'description', max_length: 4096)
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
  end
end
