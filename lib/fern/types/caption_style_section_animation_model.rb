# frozen_string_literal: true

module Fern
  module Types
    class CaptionStyleSectionAnimationModel < ::Fern::Internal::Types::Model
      field :enter_type, -> { ::Fern::Types::CaptionStyleSectionAnimationModelEnterType }, optional: false, nullable: false
      field :exit_type, -> { ::Fern::Types::CaptionStyleSectionAnimationModelExitType }, optional: false, nullable: false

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
