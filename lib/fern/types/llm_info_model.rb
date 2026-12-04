# frozen_string_literal: true

module Fern
  module Types
    class LlmInfoModel < ::Fern::Internal::Types::Model
      field :llm, -> { ::Fern::Types::Llm }, optional: false, nullable: false
      # Whether this is a pinned checkpoint version of a model rather than a top-level alias.
      field :is_checkpoint, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Maximum number of output tokens the model can generate.
      field :max_tokens_limit, -> { Integer }, optional: false, nullable: false
      # Maximum number of input context tokens the model supports.
      field :max_context_limit, -> { Integer }, optional: false, nullable: false
      # Whether the model supports image file inputs during conversations.
      field :supports_image_input, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether the model supports document (PDF) file inputs during conversations.
      field :supports_document_input, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether the model supports calling multiple tools in parallel.
      field :supports_parallel_tool_calls, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Available reasoning effort levels for this model. Null if the model does not support configurable reasoning.
      field :available_reasoning_efforts, -> { ::Fern::Internal::Types::Array[::Fern::Types::LlmReasoningEffort] }, optional: true, nullable: true
      # Available service tiers for this model. Always includes at least the standard tier.
      field :available_service_tiers, -> { ::Fern::Internal::Types::Array[::Fern::Types::LlmServiceTier] }, optional: false, nullable: false
      # Deprecation information if this model is deprecated or scheduled for deprecation. Null if the model is not affected.
      field :deprecation_info, -> { ::Fern::Types::LlmDeprecationInfoModel }, optional: true, nullable: true
      # Regional processing surcharge details if this model has additional costs in the current deployment region. Null if no surcharge applies.
      field :regional_processing_surcharge, -> { ::Fern::Types::RegionalProcessingSurchargeInfo }, optional: true, nullable: true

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
