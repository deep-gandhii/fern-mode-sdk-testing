# frozen_string_literal: true

module Fern
  module Types
    module MediaGenerationResponse
      extend ::Fern::Internal::Types::Union

      discriminant :status
      member -> { ::Fern::Types::MediaGenerationCompletedResponse }, key: 'completed'
      member -> { ::Fern::Types::MediaGenerationFailedResponse }, key: 'failed'
      member -> { ::Fern::Types::MediaGenerationInProgressResponse }, key: 'generating'
      member -> { ::Fern::Types::MediaGenerationInProgressResponse }, key: 'pending'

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
