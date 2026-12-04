# frozen_string_literal: true

module Fern
  module Types
    class LlmDeprecationInfoModel < ::Fern::Internal::Types::Model
      field :llm, -> { ::Fern::Types::Llm }, optional: false, nullable: false
      # Whether this model is currently deprecated. True if the model is immediately deprecated or within the warning period.
      field :is_deprecated, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether this model is currently in the warning period before deprecation.
      field :is_in_warning_period, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Whether traffic is currently being progressively routed to the replacement model.
      field :is_in_fallback_period, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Current percentage of traffic being routed to the replacement model (0-100).
      field :fallback_percentage, -> { Integer }, optional: true, nullable: false
      # The date when the model provider will deprecate this model. Null for immediately deprecated models.
      field :provider_deprecation_date, -> { String }, optional: true, nullable: true
      # The model that replaces this deprecated model. Traffic will be automatically routed to this model.
      field :replacement_model, -> { ::Fern::Types::Llm }, optional: true, nullable: false
      # Custom deprecation timing configuration for this model. Null if using the default configuration.
      field :deprecation_config, -> { ::Fern::Types::LlmDeprecationConfigModel }, optional: true, nullable: true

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
