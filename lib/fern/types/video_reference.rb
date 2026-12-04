# frozen_string_literal: true

module Fern
  module Types
    module VideoReference
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::StaticAssetReference }, key: 'asset'
      member -> { ::Fern::Types::GenerationReference }, key: 'generation'
      member -> { ::Fern::Types::InlineVideoReference }, key: 'inline_base64'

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
