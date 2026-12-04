# frozen_string_literal: true

module Fern
  module Types
    class ResellerWorkspaceOnboardingResponse < ::Fern::Internal::Types::Model
      field :onboarding_completed_at_unix, -> { Integer }, optional: false, nullable: true
      # The receptionist onboarding created or promoted.
      field :customer_facing_agent_id, -> { String }, optional: false, nullable: false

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
