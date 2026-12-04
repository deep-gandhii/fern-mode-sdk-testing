# frozen_string_literal: true

module Fern
  module Types
    # Agents and branches that use an agent as a subagent.
    class GetAgentSubagentDependentsResponseModel < ::Fern::Internal::Types::Model
      field :agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::GetAgentSubagentDependentsResponseModelAgentsItem] }, optional: false, nullable: false
      field :branches, -> { ::Fern::Internal::Types::Array[::Fern::Types::DependentBranchInfo] }, optional: true, nullable: false
      field :next_cursor, -> { String }, optional: true, nullable: true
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
