# frozen_string_literal: true

module Fern
  module Agents
    module Settings
      module Types
        class PatchConvAiSettingsRequest < ::Fern::Internal::Types::Model
          field :conversation_initiation_client_data_webhook, -> { ::Fern::Types::ConversationInitiationClientDataWebhook }, optional: true, nullable: false
          field :webhooks, -> { ::Fern::Types::ConvAiWebhooks }, optional: true, nullable: false
          # Whether the workspace can use MCP servers
          field :can_use_mcp_servers, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
          field :rag_retention_period_days, -> { Integer }, optional: true, nullable: false
          # Days to retain conversation embeddings. None means use the system default (30 days).
          field :conversation_embedding_retention_days, -> { Integer }, optional: true, nullable: true
          field :default_livekit_stack, -> { ::Fern::Types::LivekitStackType }, optional: true, nullable: false
          # Workspace-wide user memory policy, applied to the memory of every agent in it.
          field :user_memory, -> { ::Fern::Types::WorkspaceUserMemorySettings }, optional: true, nullable: false

          def validate!
            ::Fern::Validator.validate_integer!(rag_retention_period_days, 'rag_retention_period_days', max: 30)
            ::Fern::Validator.validate_integer!(conversation_embedding_retention_days, 'conversation_embedding_retention_days', max: 365)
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
