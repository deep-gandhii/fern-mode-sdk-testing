# frozen_string_literal: true

module Fern
  module Types
    module QualityPresetType
      extend ::Fern::Internal::Types::Enum

      STANDARD = :standard
      HIGH = :high
      ULTRA = :ultra
      ULTRA_LOSSLESS = :ultra_lossless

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
