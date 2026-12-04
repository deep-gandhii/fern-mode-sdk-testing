# frozen_string_literal: true

module Fern
  module Types
    class ConversationInitiationMetadata < ::Fern::Internal::Types::Model
      field :conversation_initiation_metadata_event, -> { ::Fern::Types::ConversationInitiationMetadataConversationInitiationMetadataEvent }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::ConversationInitiationMetadataType }, optional: true, nullable: false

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
