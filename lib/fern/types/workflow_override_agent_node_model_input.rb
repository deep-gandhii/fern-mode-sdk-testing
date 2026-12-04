# frozen_string_literal: true

module Fern
  module Types
    class WorkflowOverrideAgentNodeModelInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::WorkflowOverrideAgentNodeModelInputType }, optional: true, nullable: false
      field :position, -> { ::Fern::Types::PositionInput }, optional: true, nullable: false
      # The ids of outgoing edges in the order they should be evaluated.
      field :edge_order, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :conversation_config, -> { ::Fern::Types::ConversationalConfigAPIModelWorkflowOverrideInput }, optional: true, nullable: false
      # Specific goal for this subagent. It will be added to the system prompt and can be used to further refine the agent's behavior in this specific context.
      field :additional_prompt, -> { String }, optional: true, nullable: false
      # Additional knowledge base documents that the subagent has access to. These will be used in addition to the main agent's documents.
      field :additional_knowledge_base, -> { ::Fern::Internal::Types::Array[::Fern::Types::KnowledgeBaseLocator] }, optional: true, nullable: false
      # IDs of additional tools that the subagent has access to. These will be used in addition to the main agent's tools.
      field :additional_tool_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      # Human-readable label for the node used throughout the UI.
      field :label, -> { String }, optional: false, nullable: false
      field :entry_behavior, -> { ::Fern::Types::EntryBehavior }, optional: true, nullable: false
      # Lets the caller interrupt the response this node gives on entry. Ignored unless entry_behavior is "generate_immediately".
      field :allow_interruptions_on_entry, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
