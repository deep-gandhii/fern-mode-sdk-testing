# frozen_string_literal: true

module Fern
  module Types
    # A specification that will be used to simulate a conversation between an agent and an AI user.
    class ConversationSimulationSpecification < ::Fern::Internal::Types::Model
      field :simulated_user_config, -> { ::Fern::Types::AgentConfig }, optional: false, nullable: false
      field :tool_mock_config, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::ToolMockConfig] }, optional: true, nullable: false
      # A partial conversation history to start the simulation from. If empty, simulation starts fresh.
      field :partial_conversation_history, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptCommonModelInput] }, optional: true, nullable: false
      field :dynamic_variables, -> { Object }, optional: true, nullable: false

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
