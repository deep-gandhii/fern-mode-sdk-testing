# frozen_string_literal: true

module Fern
  module Types
    class Model < ::Fern::Internal::Types::Model
      # The unique identifier of the model.
      field :model_id, -> { String }, optional: false, nullable: false
      # The name of the model.
      field :name, -> { String }, optional: true, nullable: false
      # Whether the model can be finetuned.
      field :can_be_finetuned, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether the model can do text-to-speech.
      field :can_do_text_to_speech, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether the model can do voice conversion.
      field :can_do_voice_conversion, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether the model can use style.
      field :can_use_style, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether the model can use speaker boost.
      field :can_use_speaker_boost, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether the model serves pro voices.
      field :serves_pro_voices, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The cost factor for the model.
      field :token_cost_factor, -> { Float }, optional: true, nullable: false
      # The description of the model.
      field :description, -> { String }, optional: true, nullable: false
      # Whether the model requires alpha access.
      field :requires_alpha_access, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Deprecated. Not enforced; use `maximum_text_length_per_request` instead.
      field :max_characters_request_free_user, -> { Integer }, optional: true, nullable: false
      # Deprecated. Not enforced; use `maximum_text_length_per_request` instead.
      field :max_characters_request_subscribed_user, -> { Integer }, optional: true, nullable: false
      # The maximum number of input text characters accepted per request for this model. Longer requests are rejected.
      field :maximum_text_length_per_request, -> { Integer }, optional: true, nullable: false
      # The languages supported by the model.
      field :languages, -> { ::Fern::Internal::Types::Array[::Fern::Types::LanguageResponse] }, optional: true, nullable: false
      field :model_rates, -> { ::Fern::Types::ModelRatesResponseModel }, optional: true, nullable: false
      # The concurrency group for the model.
      field :concurrency_group, -> { String }, optional: true, nullable: false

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
