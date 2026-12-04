# frozen_string_literal: true

module Fern
  module Types
    class AgentDeploymentResponse < ::Fern::Internal::Types::Model
      # Map of branch IDs to traffic percentages
      field :traffic_percentage_branch_id_map, -> { ::Fern::Internal::Types::Hash[String, Float] }, optional: true, nullable: false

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
