# frozen_string_literal: true

module Fern
  module Types
    class AgentDeploymentRequest < ::Fern::Internal::Types::Model
      # List of deployment requests
      field :requests, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentDeploymentRequestItem] }, optional: false, nullable: false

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
