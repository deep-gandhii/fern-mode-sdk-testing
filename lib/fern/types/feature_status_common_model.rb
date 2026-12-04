# frozen_string_literal: true

module Fern
  module Types
    class FeatureStatusCommonModel < ::Fern::Internal::Types::Model
      field :enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :used, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
