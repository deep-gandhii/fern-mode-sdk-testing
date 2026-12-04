# frozen_string_literal: true

module Fern
  module Types
    class ToolRequestModel < ::Fern::Internal::Types::Model
      # Configuration for the tool
      field :tool_config, -> { ::Fern::Types::ToolRequestModelToolConfig }, optional: false, nullable: false
      # Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.
      field :response_mocks, -> { ::Fern::Internal::Types::Array[::Fern::Types::ToolResponseMockConfigInput] }, optional: true, nullable: true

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
