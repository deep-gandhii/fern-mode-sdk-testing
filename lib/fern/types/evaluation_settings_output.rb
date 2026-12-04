# frozen_string_literal: true

module Fern
  module Types
    # Settings to evaluate an agent's performance.
    # Agents are evaluated against a set of criteria, with success being defined as meeting some combination of those criteria.
    class EvaluationSettingsOutput < ::Fern::Internal::Types::Model
      # Individual criteria that the agent should be evaluated against. Each criterion is stored as an analysis item attached to the agent (see analysis_items).
      field :criteria, -> { ::Fern::Internal::Types::Array[::Fern::Types::PromptEvaluationCriteria] }, optional: true, nullable: false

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
