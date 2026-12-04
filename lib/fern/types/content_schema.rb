# frozen_string_literal: true

module Fern
  module Types
    module ContentSchema
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ArraySchema }, key: 'array'
      member -> { ::Fern::Types::AudioSchema }, key: 'audio'
      member -> { ::Fern::Types::BooleanSchema }, key: 'boolean'
      member -> { ::Fern::Types::ImageSchema }, key: 'image'
      member -> { ::Fern::Types::IntegerSchema }, key: 'integer'
      member -> { ::Fern::Types::NumberSchema }, key: 'number'
      member -> { ::Fern::Types::ObjectSchema }, key: 'object'
      member -> { ::Fern::Types::StringSchema }, key: 'string'
      member -> { ::Fern::Types::VideoSchema }, key: 'video'
      member -> { ::Fern::Types::VoiceSchema }, key: 'voice'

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
