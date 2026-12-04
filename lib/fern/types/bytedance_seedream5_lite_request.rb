# frozen_string_literal: true

module Fern
  module Types
    # Request body for the ByteDance Seedream 5.0 Lite image model.
    #
    # ByteDance models are disabled by default and require explicit approval
    # before use. Contact support to request access.
    class BytedanceSeedream5LiteRequest < ::Fern::Internal::Types::Model
      # Include to send the generation's result to the workspace's configured flows webhooks once it completes or fails. The webhook payload matches the terminal response of the corresponding GET endpoint.
      field :webhook, -> { ::Fern::Types::WebhookTarget }, optional: true, nullable: false
      # A text description of the image to generate.
      field :prompt, -> { String }, optional: false, nullable: false
      # Up to 10 reference images to edit or draw from.
      field :images, -> { ::Fern::Internal::Types::Array[::Fern::Types::ImageReference] }, optional: true, nullable: false
      # The aspect ratio of the output image. With `auto`, the model picks an aspect ratio based on the inputs.
      field :aspect_ratio, -> { ::Fern::Types::BytedanceSeedream5LiteRequestAspectRatio }, optional: true, nullable: false
      # A seed for reproducible generation: the same seed and inputs give similar output across generations. Omit for random.
      field :seed, -> { Integer }, optional: true, nullable: true
      # The model to use for the generation.
      field :model_id, -> { ::Fern::Types::BytedanceSeedream5LiteRequestModelID }, optional: false, nullable: false
      # The resolution of the output image.
      field :resolution, -> { ::Fern::Types::BytedanceSeedream5LiteRequestResolution }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(images, 'images', max_items: 10)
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
