# frozen_string_literal: true

module Fern
  module Types
    class ContentConfig < ::Fern::Internal::Types::Model
      field :sexual, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :violence, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :harassment, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :self_harm, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :profanity, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :religion_or_politics, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false
      field :medical_and_legal_information, -> { ::Fern::Types::ContentThresholdGuardrail }, optional: true, nullable: false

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
