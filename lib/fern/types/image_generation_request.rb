# frozen_string_literal: true

module Fern
  module Types
    module ImageGenerationRequest
      extend ::Fern::Internal::Types::Union

      discriminant :model_id
      member -> { ::Fern::Types::BytedanceSeedream5LiteRequest }, key: 'bytedance-seedream-5-lite'
      member -> { ::Fern::Types::BytedanceSeedream5ProRequest }, key: 'bytedance-seedream-5-pro'
      member -> { ::Fern::Types::Gemini25FlashImageRequest }, key: 'gemini-2.5-flash-image'
      member -> { ::Fern::Types::Gemini3ProImageRequest }, key: 'gemini-3-pro-image'
      member -> { ::Fern::Types::Gemini31FlashImageRequest }, key: 'gemini-3.1-flash-image'
      member -> { ::Fern::Types::Gemini31FlashLiteImageRequest }, key: 'gemini-3.1-flash-lite-image'
      member -> { ::Fern::Types::GptImage1Request }, key: 'gpt-image-1'
      member -> { ::Fern::Types::GptImage15Request }, key: 'gpt-image-1.5'
      member -> { ::Fern::Types::GptImage2Request }, key: 'gpt-image-2'
      member -> { ::Fern::Types::GptImage25FlareRequest }, key: 'gpt-image-2.5-flare'
      member -> { ::Fern::Types::GptImage25SunburstRequest }, key: 'gpt-image-2.5-sunburst'
      member -> { ::Fern::Types::GptImage26FlareRequest }, key: 'gpt-image-2.6-flare'
      member -> { ::Fern::Types::GptImage26SunburstRequest }, key: 'gpt-image-2.6-sunburst'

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
