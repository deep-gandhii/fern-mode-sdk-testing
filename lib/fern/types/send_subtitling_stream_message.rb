# frozen_string_literal: true

module Fern
  module Types
    module SendSubtitlingStreamMessage
      extend ::Fern::Internal::Types::Union

      discriminant :message_type
      member -> { ::Fern::Types::SubtitlingInputAudioChunk }, key: 'input_audio_chunk'
      member -> { ::Fern::Types::SubtitlingEndOfStream }, key: 'end_of_stream'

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
