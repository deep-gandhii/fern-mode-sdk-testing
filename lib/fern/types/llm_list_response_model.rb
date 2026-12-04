# frozen_string_literal: true

module Fern
  module Types
    class LlmListResponseModel < ::Fern::Internal::Types::Model
      # List of all available LLM models that can be used with agents.
      field :llms, -> { ::Fern::Internal::Types::Array[::Fern::Types::LlmInfoModel] }, optional: false, nullable: false
      field :default_deprecation_config, -> { ::Fern::Types::LlmDeprecationConfigModel }, optional: false, nullable: false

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
