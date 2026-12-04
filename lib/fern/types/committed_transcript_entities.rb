# frozen_string_literal: true

module Fern
  module Types
    class CommittedTranscriptEntities < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::CommittedTranscriptEntitiesMessageType }, optional: true, nullable: false
      field :text, -> { String }, optional: false, nullable: false
      field :entities, -> { ::Fern::Internal::Types::Array[::Fern::Types::CommittedTranscriptEntitiesEntitiesItem] }, optional: true, nullable: false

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
