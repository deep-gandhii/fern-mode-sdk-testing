# frozen_string_literal: true

module Fern
  module Types
    # Information about the source of conversation initiation
    class ConversationInitiationSourceInfo < ::Fern::Internal::Types::Model
      # Source of the conversation initiation
      field :source, -> { ::Fern::Types::ConversationInitiationSource }, optional: true, nullable: true
      # The SDK version number
      field :version, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(version, 'version', max_length: 50)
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
