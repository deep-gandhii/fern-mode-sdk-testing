# frozen_string_literal: true

module Fern
  module Types
    class AgentMessagesPersistedAgent < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AgentMessagesPersistedAgentType }, optional: false, nullable: false
      field :agent_id, -> { String }, optional: false, nullable: false
      # ID of the agent branch to use for this conversation
      field :branch_id, -> { String }, optional: true, nullable: true
      field :overrides, -> { ::Fern::Types::AgentMessagesOverrides }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(agent_id, 'agent_id', min_length: 1)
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
