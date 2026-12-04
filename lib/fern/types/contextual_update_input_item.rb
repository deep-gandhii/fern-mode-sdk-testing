# frozen_string_literal: true

module Fern
  module Types
    class ContextualUpdateInputItem < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ContextualUpdateInputItemType }, optional: false, nullable: false
      # Context for the agent that the user did not write, such as the client's current state.
      field :text, -> { String }, optional: false, nullable: false
      # What the update describes. The agent sees only the latest update for each `context_id`.
      field :context_id, -> { String }, optional: false, nullable: false
      # Where the LLM view renders a contextual update.
      field :placement, -> { ::Fern::Types::ContextualUpdatePlacement }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(text, 'text', min_length: 1)
        ::Fern::Validator.validate_string!(context_id, 'context_id', min_length: 1)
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
