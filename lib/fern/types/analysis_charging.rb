# frozen_string_literal: true

module Fern
  module Types
    # Cost of running post-call analysis on this conversation.
    # Present once an analysis pass has run, billed or not.
    class AnalysisCharging < ::Fern::Internal::Types::Model
      # Cumulative LLM cost of running post-call analysis on this conversation.
      field :total, -> { ::Fern::Types::AnalysisRunningTotal }, optional: false, nullable: false
      # LLM cost of the most recent post-call analysis pass on this conversation.
      field :last_run, -> { ::Fern::Types::AnalysisRunSnapshot }, optional: false, nullable: false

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
