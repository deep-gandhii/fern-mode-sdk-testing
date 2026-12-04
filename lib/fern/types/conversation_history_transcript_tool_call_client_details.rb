# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryTranscriptToolCallClientDetails < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ConversationHistoryTranscriptToolCallClientDetailsType }, optional: true, nullable: false
      field :parameters, -> { String }, optional: false, nullable: false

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
