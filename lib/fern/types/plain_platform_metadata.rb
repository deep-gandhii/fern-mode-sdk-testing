# frozen_string_literal: true

module Fern
  module Types
    class PlainPlatformMetadata < ::Fern::Internal::Types::Model
      field :conversation_initiation_source, -> { ::Fern::Types::PlainPlatformMetadataConversationInitiationSource }, optional: true, nullable: false
      field :thread_id, -> { String }, optional: false, nullable: false
      field :workspace_id, -> { String }, optional: false, nullable: false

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
