# frozen_string_literal: true

module Fern
  module Types
    # Request body for the OpenAI GPT Image 1 model. This model was retired on
    # October 23, 2026, and requests that name it are refused. Use
    # `gpt-image-2.5-sunburst` instead.
    class GptImage1Request < ::Fern::Internal::Types::Model
      # Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint.
      field :webhook, -> { ::Fern::Types::WebhookTarget }, optional: true, nullable: false
      # A text description of the image to generate.
      field :prompt, -> { String }, optional: false, nullable: false
      # Up to 5 reference images to edit or draw from.
      field :images, -> { ::Fern::Internal::Types::Array[::Fern::Types::ImageReference] }, optional: true, nullable: false
      # An image whose fully transparent areas mark where the first reference image may be edited; requires `images`.
      field :mask, -> { ::Fern::Types::ImageReference }, optional: true, nullable: false
      # The quality of the output image.
      field :quality, -> { ::Fern::Types::GptImage1RequestQuality }, optional: true, nullable: false
      # The background of the output image. With `auto`, the model picks the background that suits the image.
      field :background, -> { ::Fern::Types::GptImage1RequestBackground }, optional: true, nullable: false
      # The aspect ratio of the output image.
      field :aspect_ratio, -> { ::Fern::Types::GptImage1RequestAspectRatio }, optional: true, nullable: false
      # The model to use for the generation.
      field :model_id, -> { ::Fern::Types::GptImage1RequestModelID }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(images, 'images', max_items: 5)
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
