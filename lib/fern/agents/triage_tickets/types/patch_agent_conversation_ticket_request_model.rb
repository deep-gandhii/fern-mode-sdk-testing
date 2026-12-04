# frozen_string_literal: true

module Fern
  module Agents
    module TriageTickets
      module Types
        class PatchAgentConversationTicketRequestModel < ::Fern::Internal::Types::Model
          field :agentqa_ticket_id, -> { String }, optional: false, nullable: false
          # If provided, updates the agent issue's title. Omit to leave unchanged.
          field :title, -> { String }, optional: true, nullable: true
          # If provided, updates the agent issue's description. Omit to leave unchanged.
          field :qa_comment, -> { String }, optional: true, nullable: true
          # If provided, updates the agent issue's status. Omit to leave unchanged.
          field :status, -> { ::Fern::Types::AgentConversationTicketStatus }, optional: true, nullable: false
          # If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.
          field :assignee_user_id, -> { String }, optional: true, nullable: true
          # If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.
          field :priority, -> { ::Fern::Types::AgentConversationTicketPriority }, optional: true, nullable: false

          def validate!
            ::Fern::Validator.validate_string!(title, 'title', min_length: 1, max_length: 120)
            ::Fern::Validator.validate_string!(qa_comment, 'qa_comment', min_length: 1, max_length: 10_000)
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
