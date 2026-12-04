# frozen_string_literal: true

module Fern
  module Types
    class ToolResponseModel < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      # The type of tool
      field :tool_config, -> { ::Fern::Types::ToolResponseModelToolConfig }, optional: false, nullable: false
      field :access_info, -> { ::Fern::Types::ResourceAccessInfo }, optional: false, nullable: false
      field :usage_stats, -> { ::Fern::Types::ToolUsageStatsResponseModel }, optional: false, nullable: false
      # Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.
      field :response_mocks, -> { ::Fern::Internal::Types::Array[::Fern::Types::ToolResponseMockConfigOutput] }, optional: true, nullable: true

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
