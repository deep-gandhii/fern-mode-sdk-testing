# frozen_string_literal: true

module Fern
  module Types
    module OrderItemRequestOutput
      extend ::Fern::Internal::Types::Union

      discriminant :kind
      member -> { ::Fern::Types::DubOrderItemRequest }, key: 'dub'
      member -> { ::Fern::Types::SubtitleOrderItemRequest }, key: 'subtitles'
      member -> { ::Fern::Types::TranscriptionOrderItemRequest }, key: 'transcription'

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
