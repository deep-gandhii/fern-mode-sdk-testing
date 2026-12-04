# frozen_string_literal: true

module Fern
  module Types
    class OpenAiAudioOutputConfigOutput < ::Fern::Internal::Types::Model
      field :format, -> { ::Fern::Types::OpenAiAudioOutputFormat }, optional: true, nullable: false
      field :voice, -> { String }, optional: true, nullable: false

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
