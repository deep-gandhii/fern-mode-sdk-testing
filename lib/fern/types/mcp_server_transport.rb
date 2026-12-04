# frozen_string_literal: true

module Fern
  module Types
    module McpServerTransport
      extend ::Fern::Internal::Types::Enum

      SSE = :SSE
      STREAMABLE_HTTP = :STREAMABLE_HTTP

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
