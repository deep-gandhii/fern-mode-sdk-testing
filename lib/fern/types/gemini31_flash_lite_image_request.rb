# frozen_string_literal: true

module Fern
  module Types
    # Request body for the Google Gemini 3.1 Flash Lite image model.
    class Gemini31FlashLiteImageRequest < ::Fern::Internal::Types::Model
      # Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint.
      field :webhook, -> { ::Fern::Types::WebhookTarget }, optional: true, nullable: false
      # A text description of the image to generate.
      field :prompt, -> { String }, optional: false, nullable: false
      # The model to use for the generation.
      field :model_id, -> { ::Fern::Types::Gemini31FlashLiteImageRequestModelID }, optional: false, nullable: false
      # Up to 14 reference images to edit or draw from.
      field :images, -> { ::Fern::Internal::Types::Array[::Fern::Types::ImageReference] }, optional: true, nullable: false
      # The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs.
      field :aspect_ratio, -> { ::Fern::Types::Gemini31FlashLiteImageRequestAspectRatio }, optional: true, nullable: false
      # The resolution of the output image.
      field :resolution, -> { ::Fern::Types::Gemini31FlashLiteImageRequestResolution }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(images, 'images', max_items: 14)
      end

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
