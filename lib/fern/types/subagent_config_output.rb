# frozen_string_literal: true

module Fern
  module Types
    class SubagentConfigOutput < ::Fern::Internal::Types::Model
      # Agents this agent can hand a single turn to.
      field :agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::SubAgentOutput] }, optional: true, nullable: false
      # Lets this agent hand a single turn to a fresh copy of itself.
      field :self_subagent, -> { ::Fern::Types::SelfSubagent }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(agents, 'agents', max_items: 10)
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
