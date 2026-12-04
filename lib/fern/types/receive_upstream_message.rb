# frozen_string_literal: true

module Fern
  module Types
    module ReceiveUpstreamMessage
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::Init }, key: 'init'
      member -> { ::Fern::Types::UserTranscript }, key: 'user_transcript'
      member -> { ::Fern::Types::Ping }, key: 'ping'
      member -> { ::Fern::Types::Close }, key: 'close'
      member -> { ::Fern::Types::SpeechEngineError }, key: 'error'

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
