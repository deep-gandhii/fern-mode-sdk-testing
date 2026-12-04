# frozen_string_literal: true

module Fern
  module Types
    module TemplateOutput
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::TemplateArrayOutput }, key: 'array'
      member -> { ::Fern::Types::TemplateAudioOutput }, key: 'audio'
      member -> { ::Fern::Types::TemplateBooleanOutput }, key: 'boolean'
      member -> { ::Fern::Types::TemplateImageOutput }, key: 'image'
      member -> { ::Fern::Types::TemplateIntegerOutput }, key: 'integer'
      member -> { ::Fern::Types::TemplateNumberOutput }, key: 'number'
      member -> { ::Fern::Types::TemplateObjectOutput }, key: 'object'
      member -> { ::Fern::Types::TemplateStringOutput }, key: 'string'
      member -> { ::Fern::Types::TemplateVideoOutput }, key: 'video'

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
