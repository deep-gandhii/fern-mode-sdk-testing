# frozen_string_literal: true

module Fern
  module Types
    class SafetyResponseModel < ::Fern::Internal::Types::Model
      field :is_blocked_ivc, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :is_blocked_non_ivc, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :ignore_safety_evaluation, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
