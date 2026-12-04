# frozen_string_literal: true

module Fern
  module Types
    class OpenAiAudioConfigInput < ::Fern::Internal::Types::Model
      field :input, -> { ::Fern::Types::OpenAiAudioInputConfigInput }, optional: true, nullable: false
      field :output, -> { ::Fern::Types::OpenAiAudioOutputConfigInput }, optional: true, nullable: false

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
