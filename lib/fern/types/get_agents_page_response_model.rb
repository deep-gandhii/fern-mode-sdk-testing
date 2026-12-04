# frozen_string_literal: true

module Fern
  module Types
    class GetAgentsPageResponseModel < ::Fern::Internal::Types::Model
      # A list of agents and their metadata
      field :agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentSummaryResponseModel] }, optional: false, nullable: false
      # The next cursor to paginate through the agents
      field :next_cursor, -> { String }, optional: true, nullable: true
      # Whether there are more agents to paginate through
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
