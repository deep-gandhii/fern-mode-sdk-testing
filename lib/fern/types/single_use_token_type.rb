# frozen_string_literal: true

module Fern
  module Types
    module SingleUseTokenType
      extend ::Fern::Internal::Types::Enum

      REALTIME_SCRIBE = :realtime_scribe
      BATCH_SCRIBE = :batch_scribe
      TTS_WEBSOCKET = :tts_websocket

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
