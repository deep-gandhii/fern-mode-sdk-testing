# frozen_string_literal: true

module Fern
  module Types
    module McpToolCallClientEventMcpToolCall
      extend ::Fern::Internal::Types::Union

      discriminant :state
      member -> { ::Fern::Types::McpToolCallClientEventLoadingData }, key: 'loading'
      member -> { ::Fern::Types::McpToolCallClientEventAwaitingApprovalData }, key: 'awaiting_approval'
      member -> { ::Fern::Types::McpToolCallClientEventSuccessData }, key: 'success'
      member -> { ::Fern::Types::McpToolCallClientEventFailureData }, key: 'failure'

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
