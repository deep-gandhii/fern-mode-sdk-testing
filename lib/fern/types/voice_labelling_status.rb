# frozen_string_literal: true

module Fern
  module Types
    module VoiceLabellingStatus
      extend ::Fern::Internal::Types::Enum

      IN_REVIEW = :in_review
      REVIEW_COMPLETE = :review_complete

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
