# frozen_string_literal: true

module Fern
  module Types
    class UserFeedback < ::Fern::Internal::Types::Model
      field :score, -> { ::Fern::Types::UserFeedbackScore }, optional: false, nullable: false
      field :time_in_call_secs, -> { Integer }, optional: false, nullable: false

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
