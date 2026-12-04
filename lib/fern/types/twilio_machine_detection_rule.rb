# frozen_string_literal: true

module Fern
  module Types
    # Action to take on a live call for the given AMD verdicts.
    class TwilioMachineDetectionRule < ::Fern::Internal::Types::Model
      field :action, -> { ::Fern::Types::TwilioMachineDetectionAction }, optional: false, nullable: false
      # Verdicts that trigger the action.
      field :answered_by, -> { ::Fern::Internal::Types::Array[::Fern::Types::TwilioAnsweredBy] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(answered_by, 'answered_by', min_items: 1)
      end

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
