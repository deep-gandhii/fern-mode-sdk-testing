# frozen_string_literal: true

module Fern
  module Types
    class StudioTextStyleOutlineModel < ::Fern::Internal::Types::Model
      field :enabled, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :color, -> { String }, optional: false, nullable: false
      field :opacity, -> { Float }, optional: false, nullable: false
      field :width, -> { Float }, optional: false, nullable: false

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
