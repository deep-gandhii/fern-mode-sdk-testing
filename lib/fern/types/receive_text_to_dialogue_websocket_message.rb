# frozen_string_literal: true

module Fern
  module Types
    module ReceiveTextToDialogueWebsocketMessage
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::AudioChunk }
      member -> { ::Fern::Types::FinalAudioForTurn }
      member -> { ::Fern::Types::Final }
      member -> { ::Fern::Types::Error }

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
