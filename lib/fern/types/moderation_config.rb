# frozen_string_literal: true

module Fern
  module Types
    class ModerationConfig < ::Fern::Internal::Types::Model
      field :sexual, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :violence, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :violence_graphic, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :harassment, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :harassment_threatening, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :hate, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :hate_threatening, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :self_harm_instructions, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :self_harm, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :self_harm_intent, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false
      field :sexual_minors, -> { ::Fern::Types::ThresholdGuardrail }, optional: true, nullable: false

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
