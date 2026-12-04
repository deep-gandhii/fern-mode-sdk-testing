# frozen_string_literal: true

module Fern
  module Types
    # A single behavioral rule for the agent.
    class AgentRule < ::Fern::Internal::Types::Model
      field :title, -> { String }, optional: false, nullable: false
      field :description, -> { String }, optional: false, nullable: false
      # How strictly the receptionist follows a rule.
      field :priority, -> { ::Fern::Types::RulePriority }, optional: true, nullable: false
      # ID of the rule.
      field :id, -> { String }, optional: true, nullable: false
      # Unix timestamp (seconds since epoch)
      field :created_at_unix, -> { Integer }, optional: true, nullable: false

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
