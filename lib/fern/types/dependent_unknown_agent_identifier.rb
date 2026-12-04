# frozen_string_literal: true

module Fern
  module Types
    # A model that represents an agent dependent on a knowledge base/tools
    # to which the user has no direct access.
    class DependentUnknownAgentIdentifier < ::Fern::Internal::Types::Model
      # If the agent is a transitive dependent, contains IDs of the resources that the agent depends on directly.
      field :referenced_resource_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :id, -> { String }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::DependentUnknownAgentIdentifierType }, optional: true, nullable: false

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
