# frozen_string_literal: true

module Fern
  module Types
    class ConversationConfigOverrideConfig < ::Fern::Internal::Types::Model
      # Whether to allow overriding the text_only field.
      field :text_only, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether to allow overriding the max_duration_seconds field.
      field :max_duration_seconds, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
