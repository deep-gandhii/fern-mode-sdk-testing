# frozen_string_literal: true

module Fern
  module Types
    class LlmInputOutputTokensUsage < ::Fern::Internal::Types::Model
      field :input, -> { ::Fern::Types::LlmTokensCategoryUsage }, optional: true, nullable: false
      field :input_cache_read, -> { ::Fern::Types::LlmTokensCategoryUsage }, optional: true, nullable: false
      field :input_cache_write, -> { ::Fern::Types::LlmTokensCategoryUsage }, optional: true, nullable: false
      field :output_total, -> { ::Fern::Types::LlmTokensCategoryUsage }, optional: true, nullable: false
      field :output_total_reasoning_portion, -> { ::Fern::Types::LlmTokensCategoryUsage }, optional: true, nullable: false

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
