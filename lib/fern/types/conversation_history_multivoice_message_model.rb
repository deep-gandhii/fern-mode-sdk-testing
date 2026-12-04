# frozen_string_literal: true

module Fern
  module Types
    # Represents a message from a multi-voice agent.
    class ConversationHistoryMultivoiceMessageModel < ::Fern::Internal::Types::Model
      field :parts, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryMultivoiceMessagePartModel] }, optional: false, nullable: false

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
