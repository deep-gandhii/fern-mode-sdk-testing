# frozen_string_literal: true

module Fern
  module Types
    class AgentConversationTicketResponseModel < ::Fern::Internal::Types::Model
      field :agentqa_ticket_id, -> { String }, optional: false, nullable: false
      field :workspace_id, -> { String }, optional: false, nullable: false
      field :owner_user_id, -> { String }, optional: false, nullable: false
      field :agent_id, -> { String }, optional: false, nullable: false
      field :needs_clustering, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # One-line headline for the agent issue. None only on issues created before titles existed.
      field :title, -> { String }, optional: false, nullable: true
      # Always null. Issue types are labels, written as `issue_type:<value>`.
      field :issue_type, -> { Object }, optional: true, nullable: true
      field :labels, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :conversation_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :first_seen_unix_secs, -> { Integer }, optional: false, nullable: true
      field :last_seen_unix_secs, -> { Integer }, optional: false, nullable: true
      field :qa_comment, -> { String }, optional: false, nullable: true
      field :ticket_comments, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketCommentResponseModel] }, optional: false, nullable: false
      field :turn_comments, -> { ::Fern::Internal::Types::Array[::Fern::Types::TurnCommentResponseModel] }, optional: false, nullable: false
      field :status, -> { ::Fern::Types::AgentConversationTicketStatus }, optional: false, nullable: false
      field :priority, -> { ::Fern::Types::AgentConversationTicketPriority }, optional: false, nullable: false
      field :priority_changes, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketPriorityChangeResponseModel] }, optional: false, nullable: false
      field :status_changes, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketStatusChangeResponseModel] }, optional: false, nullable: false
      # The agent issue this one was merged into, set while its status is 'merged'.
      field :merged_into_ticket_id, -> { String }, optional: true, nullable: true
      field :source, -> { ::Fern::Types::AgentConversationTicketSource }, optional: false, nullable: false
      field :assignee_user_id, -> { String }, optional: false, nullable: true
      field :created_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :updated_at_unix_secs, -> { Integer }, optional: false, nullable: false
      # Where the list's `search` query matched. Set only on searched lists.
      field :search_match, -> { ::Fern::Types::TicketSearchMatchResponseModel }, optional: true, nullable: true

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
