# frozen_string_literal: true

module Fern
  module Types
    class ContentGuardrailOutput < ::Fern::Internal::Types::Model
      field :execution_mode, -> { ::Fern::Types::GuardrailExecutionMode }, optional: true, nullable: false
      field :config, -> { ::Fern::Types::ContentConfig }, optional: true, nullable: false
      field :trigger_action, -> { ::Fern::Types::ContentGuardrailOutputTriggerAction }, optional: true, nullable: false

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
